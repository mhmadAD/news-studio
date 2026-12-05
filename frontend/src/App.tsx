import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import type { FormEvent } from 'react'
import type { Article, ArticleCreate } from './types'
import './App.css'

function getSourceName(source: string): string {
  try {
    return new URL(source).hostname.replace('www.', '')
  } catch {
    return source
  }
}

function App() {
  const { id } = useParams()

  const [articles, setArticles] = useState<Article[]>([])

  const selectedArticle = articles.find(
    (article) => article.id === Number(id)
  )

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const [submitting, setSubmitting] = useState<boolean>(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [formSuccess, setFormSuccess] = useState<string | null>(null)

  const [formData, setFormData] = useState<ArticleCreate>({
    title: '',
    body: '',
    source: '',
  })

  useEffect(() => {
    async function fetchArticles() {
      try {
        const response = await fetch('http://127.0.0.1:8000/articles')

        if (!response.ok) {
          throw new Error('Failed to fetch articles')
        }

        const data: Article[] = await response.json()
        setArticles(data)
      } catch {
        setError('تعذر تحميل المقالات، يرجى التأكد من تشغيل السيرفر')
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [])

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (submitting) {
      return
    }

    setFormError(null)
    setFormSuccess(null)

    if (
      !formData.title.trim() ||
      !formData.body.trim() ||
      !formData.source.trim()
    ) {
      setFormError('يرجى تعبئة جميع الحقول')
      return
    }

    try {
      const url = new URL(formData.source.trim())

      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        throw new Error('Invalid protocol')
      }
    } catch {
      setFormError('يرجى إدخال رابط مصدر صالح')
      return
    }

    setSubmitting(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title.trim(),
          body: formData.body.trim(),
          source: formData.source.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create article')
      }

      const newArticle: Article = await response.json()

      setArticles((previousArticles) => [
        ...previousArticles,
        newArticle,
      ])

      setFormData({
        title: '',
        body: '',
        source: '',
      })

      setFormSuccess('تمت إضافة المقال بنجاح')
    } catch {
      setFormError('تعذر إضافة المقال، يرجى المحاولة مرة أخرى')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>News Studio</h1>
        <p>مرحباً بكم في موقع الأخبار</p>
      </header>

      {loading ? (
        <p className="loading-message">جاري تحميل المقالات...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : (
        <main className="main-content">
          <aside className="articles-list">
            <h2>المقالات ({articles.length})</h2>

            <form className="article-form" onSubmit={handleSubmit}>
              <h2>إضافة مقال جديد</h2>

              <label htmlFor="title">عنوان المقال</label>
              <input
                id="title"
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                disabled={submitting}
                required
              />

              <label htmlFor="body">محتوى المقال</label>
              <textarea
                id="body"
                value={formData.body}
                onChange={(e) =>
                  setFormData({ ...formData, body: e.target.value })
                }
                rows={5}
                disabled={submitting}
                required
              />

              <label htmlFor="source">رابط المصدر</label>
              <input
                id="source"
                type="url"
                value={formData.source}
                onChange={(e) =>
                  setFormData({ ...formData, source: e.target.value })
                }
                disabled={submitting}
                required
              />

              <button type="submit" disabled={submitting}>
                {submitting ? 'جاري إضافة المقال...' : 'إضافة المقال'}
              </button>

              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}

              {formSuccess && (
                <p className="form-success" role="status">
                  {formSuccess}
                </p>
              )}
            </form>

            {articles.map((article) => (
              <div
                className={`article-card ${selectedArticle?.id === article.id ? 'active' : ''}`}
                key={article.id}
              >
                <h2>
                  <Link
                    to={`/articles/${article.id}`}
                    className="article-title"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p>
                  المصدر:{' '}
                  <a
                    href={article.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {getSourceName(article.source)}
                  </a>
                </p>
              </div>
            ))}
          </aside>

          <article className="article-details">
            {selectedArticle ? (
              <>
                <h2>{selectedArticle.title}</h2>

                <p style={{ whiteSpace: 'pre-wrap' }}>
                  {selectedArticle.body}
                </p>

                <p>
                  المصدر:{' '}
                  <a
                    href={selectedArticle.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {getSourceName(selectedArticle.source)}
                  </a>
                </p>

                <Link to="/" className="close-button">
                  إغلاق المقال
                </Link>
              </>
            ) : id !== undefined ? (
              <>
                <p>لم يتم العثور على المقال المطلوب</p>

                <Link to="/" className="close-button">
                  العودة إلى الصفحة الرئيسية
                </Link>
              </>
            ) : (
              <p>اختر مقالاً من القائمة لعرض محتواه الكامل</p>
            )}
          </article>
        </main>
      )}
    </div>
  )
}

export default App