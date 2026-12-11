import { useState, useEffect, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import type { FormEvent } from 'react'

import type {
  Article,
  ArticleCreate,
  AIAction,
  AIResults,
} from './types'

import { generateAI } from './aiService'
import ArticleClassification from './ArticleClassification'
import ArticleComparison from './ArticleComparison'

import {
  Newspaper,
  Search,
  Sparkles,
  Zap,
  Share2,
  Copy,
  CheckCircle,
  AlertCircle,
  FilePenLine,
  ShieldCheck,
} from 'lucide-react'

import {
  FaFacebook,
  FaInstagram,
} from 'react-icons/fa'

import { FaXTwitter } from 'react-icons/fa6'

import './App.css'


// Get Source Name

function getSourceName(source: string): string {
  try {
    return new URL(source).hostname.replace('www.', '')
  } catch {
    return source
  }
}
// Editorial Policy Rule Names

const RULE_NAMES = {
  R1: 'الحياد والموضوعية',
  R2: 'الدقة في نقل الحقائق',
  R3: 'إسناد المعلومات إلى مصادرها',
  R4: 'الوضوح والإيجاز',
  R5: 'الاتساق',
}


function App() {

  const { id } = useParams()

  const navigate = useNavigate()

  const [articles, setArticles] = useState<Article[]>([])
  const [search, setSearch] = useState('')
  const [view, setView] = useState<AIAction | 'article' | 'compare'>('article')
  const filteredArticles = articles.filter(article =>
    `${article.title} ${article.source}`.toLowerCase().includes(search.trim().toLowerCase())
  )

  const selectedArticle = articles.find(
    (article) => article.id === Number(id)
  )


  // Temporary Article State

  const [customArticle, setCustomArticle] = useState<{
    title: string
    body: string
  } | null>(null)

  const activeArticle = selectedArticle ?? (
    id === undefined ? customArticle : null
  )

  const activeKey = selectedArticle
    ? String(selectedArticle.id)
    : activeArticle
      ? 'custom'
      : undefined


  // Loading and Form States

  const [loading, setLoading] = useState<boolean>(true)

  const [error, setError] = useState<string | null>(null)

  const [submitting, setSubmitting] = useState<boolean>(false)

  const [formError, setFormError] = useState<string | null>(null)

  const [formSuccess, setFormSuccess] = useState<string | null>(null)


  // Structured AI States

  const [aiResults, setAiResults] = useState<
    Record<string, AIResults>
  >({})

  const [aiLoading, setAiLoading] = useState<AIAction | null>(null)

  const [aiErrors, setAiErrors] = useState<
    Record<string, string>
  >({})


  // Toast Notification State

  const [toast, setToast] = useState<{
    message: string
    type: 'success' | 'error'
  } | null>(null)

  const toastTimer = useRef<number | null>(null)


  // Reading Progress Bar State

  const [readingProgress, setReadingProgress] = useState(0)

  const articleContentRef = useRef<HTMLDivElement | null>(null)


  // Article Form State

  const [formData, setFormData] = useState<ArticleCreate>({
    title: '',
    body: '',
    source: '',
  })


  // Current Article AI Results

  const currentAIResults = activeKey !== undefined
    ? aiResults[activeKey]
    : undefined

  const summary = currentAIResults?.summary

  const headlines = currentAIResults?.headlines

  const social = currentAIResults?.social

  const editedText = currentAIResults?.edit

  const checkResult = currentAIResults?.check

  const passedRules = checkResult?.results.filter(
    (rule) => rule.status === 'pass'
  ).length ?? 0

  const complianceScore = checkResult
    ? (passedRules / checkResult.results.length) * 100
    : null


  // Copy AI Results with Toast Notification

  async function copyText(text: string) {

    try {

      await navigator.clipboard.writeText(text)

      setToast({
        message: 'تم النسخ بنجاح',
        type: 'success',
      })

    } catch {

      setToast({
        message: 'تعذر نسخ النص',
        type: 'error',
      })

    }

    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current)
    }

    toastTimer.current = window.setTimeout(() => {
      setToast(null)
      toastTimer.current = null
    }, 2000)

  }


  // Clean Up Toast Timer

  useEffect(() => {

    return () => {

      if (toastTimer.current !== null) {
        window.clearTimeout(toastTimer.current)
      }

    }

  }, [])


  // Fetch Articles

  useEffect(() => {

    async function fetchArticles() {

      try {

        const response = await fetch(
          'http://127.0.0.1:8000/articles'
        )

        if (!response.ok) {
          throw new Error('Failed to fetch articles')
        }

        const data: Article[] = await response.json()

        setArticles(data)

      } catch {

        setError(
          'تعذر تحميل المقالات، يرجى التأكد من تشغيل السيرفر'
        )

      } finally {

        setLoading(false)

      }

    }

    fetchArticles()

  }, [])


  // Reset Scroll When Opening a New Article

  useEffect(() => {

    setReadingProgress(0)
    setView('article')

    document.querySelector('.article-details')?.scrollTo({ top: 0 })

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })

  }, [activeArticle])


  // Calculate Reading Progress

  useEffect(() => {

    if (!activeArticle) {

      setReadingProgress(0)

      return

    }

    function updateReadingProgress() {

      const articleContent = articleContentRef.current

      if (!articleContent) {
        return
      }

      const rect = articleContent.getBoundingClientRect()
      const panel = articleContent.closest<HTMLElement>('.article-details')
      const desktop = window.matchMedia('(min-width: 1001px)').matches
      const panelTop = desktop && panel ? panel.getBoundingClientRect().top + panel.clientTop : 0
      const scrollPosition = desktop && panel ? panel.scrollTop : window.scrollY
      const viewportHeight = desktop && panel ? panel.clientHeight : window.innerHeight
      const articleTop = rect.top - panelTop + scrollPosition
      const articleBottom = rect.bottom - panelTop + scrollPosition

      const startPosition = Math.max(
        articleTop - viewportHeight * 0.75,
        0
      )

      const endPosition = Math.max(
        articleBottom - viewportHeight,
        startPosition
      )

      const readingDistance =
        endPosition - startPosition

      let progress: number

      if (readingDistance <= 0) {

        progress = rect.bottom - panelTop <= viewportHeight
          ? 100
          : 0

      } else {

        progress =
          ((scrollPosition - startPosition) /
            readingDistance) * 100

      }

      const boundedProgress = Math.min(
        Math.max(progress, 0),
        100
      )

      setReadingProgress(boundedProgress)

    }


    // Listen for Scroll Events

    window.addEventListener(
      'scroll',
      updateReadingProgress,
      { passive: true }
    )


    // Listen for Window Resize Events

    window.addEventListener(
      'resize',
      updateReadingProgress
    )


    // Observe Article Size Changes

    const observer = new ResizeObserver(
      updateReadingProgress
    )

    if (articleContentRef.current) {

      observer.observe(articleContentRef.current)

    }

    const articleDetails = articleContentRef.current
      ?.closest('.article-details')

    if (articleDetails) {

      observer.observe(articleDetails)
      articleDetails.addEventListener('scroll', updateReadingProgress, { passive: true })

    }

    updateReadingProgress()


    // Clean Up Event Listeners

    return () => {

      window.removeEventListener(
        'scroll',
        updateReadingProgress
      )

      window.removeEventListener(
        'resize',
        updateReadingProgress
      )

      articleDetails?.removeEventListener('scroll', updateReadingProgress)
      observer.disconnect()

    }

  }, [activeArticle, currentAIResults, view])


  // Add Article to Database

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

      if (
        url.protocol !== 'http:' &&
        url.protocol !== 'https:'
      ) {

        throw new Error('Invalid protocol')

      }

    } catch {

      setFormError('يرجى إدخال رابط مصدر صالح')

      return

    }

    setSubmitting(true)

    try {

      const response = await fetch(
        'http://127.0.0.1:8000/articles',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            title: formData.title.trim(),
            body: formData.body.trim(),
            source: formData.source.trim(),
          }),
        }
      )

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

      setFormError(
        'تعذر إضافة المقال، يرجى المحاولة مرة أخرى'
      )

    } finally {

      setSubmitting(false)

    }

  }


  // Process Article Without Saving

  function handleCustomArticle() {

    if (aiLoading || submitting) {

      return

    }

    setFormError(null)
    setFormSuccess(null)

    const articleBody = formData.body.trim()

    if (!articleBody) {

      setFormError('يرجى إدخال محتوى المقال أولاً')

      return

    }

    setCustomArticle({
      title: formData.title.trim() || 'مقال مؤقت',
      body: articleBody,
    })


    // Clear Previous Temporary Article Results

    setAiResults((previousResults) => ({
      ...previousResults,

      custom: {},
    }))


    // Clear Previous Temporary Article Errors

    setAiErrors((previousErrors) => ({
      ...previousErrors,

      custom: '',
    }))

    setFormSuccess(
      'المقال جاهز للمعالجة دون حفظه في قاعدة البيانات'
    )

    setReadingProgress(0)

    navigate('/')

  }


  // Close Current Article

  function handleCloseArticle() {

    setCustomArticle(null)

    setReadingProgress(0)

    navigate('/')

  }


  // Structured AI Handler

  async function handleAI(action: AIAction) {

    if (
      !activeArticle ||
      activeKey === undefined ||
      aiLoading
    ) {

      return

    }

    const articleKey = activeKey

    const articleText = activeArticle.body

    setView(action)
    document.querySelector('.article-details')?.scrollTo({ top: 0 })
    setAiLoading(action)

    setAiErrors((previousErrors) => ({
      ...previousErrors,

      [articleKey]: '',
    }))

    try {

      const result = action === 'check'
        ? await generateAI(
            action,
            editedText ?? articleText,
            articleText
          )
        : await generateAI(
            action,
            articleText
          )

      let newResult: AIResults


      // Summary Response

      if (
        action === 'summary' &&
        'summary' in result &&
        typeof result.summary === 'string'
      ) {

        newResult = {
          summary: result.summary,
        }

      }


      // Headlines Response

      else if (
        action === 'headlines' &&
        'headlines' in result &&
        Array.isArray(result.headlines) &&
        result.headlines.length === 3 &&
        result.headlines.every(
          (headline) => typeof headline === 'string'
        )
      ) {

        newResult = {
          headlines: result.headlines,
        }

      }


      // Social Media Response

      else if (
        action === 'social' &&
        'facebook' in result &&
        'x' in result &&
        'instagram' in result &&
        typeof result.facebook === 'string' &&
        typeof result.x === 'string' &&
        typeof result.instagram === 'string'
      ) {

        newResult = {
          social: {
            facebook: result.facebook,
            x: result.x,
            instagram: result.instagram,
          },
        }

      }

      // Edit Response

else if (
  action === 'edit' &&
  'edited_text' in result &&
  typeof result.edited_text === 'string'
) {
  newResult = {
    edit: result.edited_text,
    check: undefined,
  }
}

// Check Response

else if (
  action === 'check' &&
  'results' in result &&
  Array.isArray(result.results) &&
  result.results.length === 5
) {
  newResult = {
    check: result,
  }
} else {
  throw new Error('Invalid AI response format')
}

   


      // Save Results for Current Article

      setAiResults((previousResults) => ({
        ...previousResults,

        [articleKey]: {
          ...previousResults[articleKey],
          ...newResult,
        },
      }))

    } catch (error) {

      setAiErrors((previousErrors) => ({
        ...previousErrors,

        [articleKey]:
          error instanceof TypeError
            ? 'تعذر الاتصال بالسيرفر، يرجى التأكد من تشغيله.'
            : 'تعذر تنفيذ طلب الذكاء الاصطناعي، يرجى المحاولة مرة أخرى.',
      }))

    } finally {

      setAiLoading(null)

    }

  }


  return (

    <div className="app">


      {/* Reading Progress Bar */}

      {activeArticle && view === 'article' && (

        <div
          className="reading-progress-container"
          role="progressbar"
          aria-label="تقدم قراءة المقال"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(readingProgress)}
        >

          <div
            className="reading-progress-bar"
            style={{
              width: `${readingProgress}%`,
            }}
          />

        </div>

      )}


      {/* Toast Notification */}

      {toast && (

        <div
          className={`toast-notification toast-${toast.type}`}
          role={toast.type === 'error' ? 'alert' : 'status'}
        >

          {toast.type === 'success' ? (

            <CheckCircle size={24} />

          ) : (

            <AlertCircle size={24} />

          )}

          <span>{toast.message}</span>

        </div>

      )}


      {/* Header */}

      <header className="app-header">

        <div className="brand"><span className="brand-icon"><Newspaper size={26} /></span><div><h1>News Studio</h1><p>منصة التحرير الإخباري الذكي</p></div></div>
        <div className="header-label">مساحة العمل التحريرية <span>AI</span></div>

      </header>


      {loading ? (

        <p className="loading-message">

          جاري تحميل المقالات...

        </p>

      ) : error ? (

        <p className="error-message">

          {error}

        </p>

      ) : (

        <><div className="workspace-stats"><div><Newspaper size={19}/><strong>{articles.length}</strong><span>مقال متاح</span></div><div><Sparkles size={19}/><strong>5</strong><span>أدوات ذكية</span></div><div><ShieldCheck size={19}/><strong>{Object.keys(RULE_NAMES).length}</strong><span>قواعد تحريرية</span></div></div>
        <main className="main-content">


          {/* Right Sidebar - Articles List */}

          <aside className="articles-list">

            <h2>مكتبة المقالات <span className="article-count">{articles.length}</span></h2>
            <label className="search-box"><Search size={17}/><input aria-label="البحث عن مقال" placeholder="ابحث بالعنوان أو المصدر" value={search} onChange={e => setSearch(e.target.value)}/></label>


            {/* Add or Process Article Form */}

            <details className="article-composer">
              <summary>إضافة أو معالجة مقال</summary>
            <form
              className="article-form"
              onSubmit={handleSubmit}
            >




              <label htmlFor="title">

                عنوان المقال

              </label>


              <input
                id="title"
                type="text"
                placeholder="أدخل عنوان المقال"
                value={formData.title}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: e.target.value,
                  })
                }
                disabled={submitting}
              />


              <label htmlFor="body">

                محتوى المقال

              </label>


              <textarea
                id="body"
                placeholder="اكتب أو الصق محتوى أي مقال هنا..."
                value={formData.body}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    body: e.target.value,
                  })
                }
                rows={3}
                disabled={submitting}
                required
              />


              <label htmlFor="source">

                رابط المصدر

              </label>


              <input
                id="source"
                type="url"
                placeholder="https://..."
                value={formData.source}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    source: e.target.value,
                  })
                }
                disabled={submitting}
              />


              {/* Save Article Button */}

              <button
                type="submit"
                disabled={submitting}
              >

                {submitting
                  ? 'جاري إضافة المقال...'
                  : 'إضافة المقال'}

              </button>


              {/* Process Without Saving Button */}

              <button
                className="custom-article-button"
                type="button"
                onClick={handleCustomArticle}
                disabled={submitting || aiLoading !== null}
              >

                <Sparkles size={17} />

                معالجة دون حفظ

              </button>


              {/* Temporary Article Instructions */}

              <p className="custom-article-hint">

                العنوان والمصدر مطلوبان عند حفظ المقال فقط.
                للمعالجة المباشرة يكفي إدخال محتوى المقال.

              </p>


              {/* Form Error Message */}

              {formError && (

                <p className="form-error" role="alert">

                  {formError}

                </p>

              )}


              {/* Form Success Message */}

              {formSuccess && (

                <p className="form-success" role="status">

                  {formSuccess}

                </p>

              )}

            </form>
            </details>


            {/* Articles List */}

            {filteredArticles.length === 0 && <p className="empty-search">لا توجد مقالات مطابقة.</p>}
            {filteredArticles.map((article) => (

              <div
                className={`article-card ${
                  selectedArticle?.id === article.id
                    ? 'active'
                    : ''
                }`}
                key={article.id}
              >

                <h2>

                  <Link
                    to={`/articles/${article.id}`}
                    className="article-title"
                    onClick={() => setCustomArticle(null)}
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


          {/* Center - Article Details */}

          <article className="article-details">

            {activeArticle ? (

              <>

                <div className="article-kicker">مساحة التحرير / {selectedArticle ? getSourceName(selectedArticle.source) : 'مقال مؤقت'}</div>
                <h2>{activeArticle.title}</h2>
                <ArticleClassification
                  key={JSON.stringify([activeKey, activeArticle.title, activeArticle.body])}
                  title={activeArticle.title}
                  body={activeArticle.body}
                />
                <div className="workspace-tabs" role="group" aria-label="عرض المقال والنتائج">
                  {([
                    ['article', 'الأصل'], ['summary', 'الملخص'], ['headlines', 'العناوين'], ['social', 'المنشورات'], ['edit', 'التحرير'], ['compare', 'المقارنة'], ['check', 'الفحص']
                  ] as const).map(([key, label]) => (
                    <button key={key} type="button" aria-pressed={view === key} className={view === key ? 'selected' : ''} disabled={key === 'compare' && !editedText} onClick={() => { setView(key); document.querySelector('.article-details')?.scrollTo({top: 0}) }}>
                      {label}{key === 'compare' ? editedText && <span className="result-dot"/> : key !== 'article' && currentAIResults?.[key] && <span className="result-dot"/>}
                    </button>
                  ))}
                </div>
                {view !== 'article' && view !== 'compare' && !currentAIResults?.[view] && <div className="result-placeholder"><Sparkles size={28}/><h3>{aiLoading === view ? 'جاري معالجة المقال...' : 'النتيجة غير متاحة بعد'}</h3><p>{aiLoading === view ? 'يرجى الانتظار حتى انتهاء الطلب.' : 'استخدم أداة التحرير المناسبة لتوليد النتيجة.'}</p></div>}


                {/* Temporary Article Notice */}

                {activeKey === 'custom' && (

                  <p className="custom-article-notice">

                    <Sparkles size={17} />

                    هذا مقال مؤقت للمعالجة بالذكاء الاصطناعي،
                    وغير محفوظ في قاعدة البيانات.

                  </p>

                )}


                {/* AI Summary Result */}

                {view === 'summary' && summary && (

                  <section className="ai-results summary-result">

                    <div className="ai-result-header">

                      <h3>

                        <Sparkles size={22} />

                        الملخص الذكي

                      </h3>


                      <button
                        className="ai-copy-button"
                        type="button"
                        onClick={() => copyText(summary)}
                      >

                        <Copy size={15} />

                        نسخ

                      </button>

                    </div>


                    <p>{summary}</p>


                    <div className="ai-result-footer">

                      تم التوليد بواسطة الذكاء الاصطناعي

                    </div>

                  </section>

                )}


                {/* AI Headlines Result */}

                {view === 'headlines' && headlines && headlines.length > 0 && (

                  <section className="ai-results headlines-result">

                    <div className="ai-result-header">

                      <h3>

                        <Zap size={22} />

                        العناوين المقترحة

                      </h3>


                      <button
                        className="ai-copy-button"
                        type="button"
                        onClick={() =>
                          copyText(
                            headlines
                              .map(
                                (headline, index) =>
                                  `${index + 1}. ${headline}`
                              )
                              .join('\n')
                          )
                        }
                      >

                        <Copy size={15} />

                        نسخ الكل

                      </button>

                    </div>


                    <div className="headlines-list">

                      {headlines.map((headline, index) => (

                        <div
                          className="headline-item"
                          key={index}
                        >

                          <span className="headline-number">

                            {index + 1}

                          </span>


                          <p>{headline}</p>


                          <button
                            className="ai-copy-button"
                            type="button"
                            title="نسخ العنوان"
                            aria-label="نسخ العنوان"
                            onClick={() => copyText(headline)}
                          >

                            <Copy size={15} />

                          </button>

                        </div>

                      ))}

                    </div>


                    <div className="ai-result-footer">

                      تم التوليد بواسطة الذكاء الاصطناعي

                    </div>

                  </section>

                )}


                {/* AI Social Media Result */}

                {view === 'social' && social && (

                  <section className="ai-results social-result">

                    <div className="ai-result-header">

                      <h3>

                        <Share2 size={22} />

                        منشورات التواصل الاجتماعي

                      </h3>


                      <button
                        className="ai-copy-button"
                        type="button"
                        onClick={() =>
                          copyText(
                            [
                              `Facebook:\n${social.facebook}`,
                              `X:\n${social.x}`,
                              `Instagram:\n${social.instagram}`,
                            ].join('\n\n')
                          )
                        }
                      >

                        <Copy size={15} />

                        نسخ الكل

                      </button>

                    </div>


                    <div className="social-posts-list">


                      {/* Facebook Post */}

                      <div className="social-post facebook-post">

                        <div className="social-post-header">

                          <h4>

                            <FaFacebook
                              size={22}
                              color="#1877F2"
                            />

                            Facebook

                          </h4>


                          <button
                            className="ai-copy-button"
                            type="button"
                            onClick={() =>
                              copyText(social.facebook)
                            }
                          >

                            <Copy size={15} />

                            نسخ

                          </button>

                        </div>


                        <p>{social.facebook}</p>

                      </div>


                      {/* X Post */}

                      <div className="social-post x-post">

                        <div className="social-post-header">

                          <h4>

                            <FaXTwitter
                              size={22}
                              color="#111111"
                            />

                            X

                          </h4>


                          <button
                            className="ai-copy-button"
                            type="button"
                            onClick={() =>
                              copyText(social.x)
                            }
                          >

                            <Copy size={15} />

                            نسخ

                          </button>

                        </div>


                        <p>{social.x}</p>

                      </div>


                      {/* Instagram Post */}

                      <div className="social-post instagram-post">

                        <div className="social-post-header">

                          <h4>

                            <FaInstagram
                              size={22}
                              color="#E1306C"
                            />

                            Instagram

                          </h4>


                          <button
                            className="ai-copy-button"
                            type="button"
                            onClick={() =>
                              copyText(social.instagram)
                            }
                          >

                            <Copy size={15} />

                            نسخ

                          </button>

                        </div>


                        <p>{social.instagram}</p>

                      </div>

                    </div>


                    <div className="ai-result-footer">

                      تم التوليد بواسطة الذكاء الاصطناعي

                    </div>

                  </section>

                )}
                {/* AI Edit Result */}

{view === 'edit' && editedText && (

  <section className="ai-results edit-result">

    <div className="ai-result-header">

      <h3>
        <FilePenLine size={22} />
        المقال المحرر وفق السياسة
      </h3>

      <button
        className="ai-copy-button"
        type="button"
        onClick={() => copyText(editedText)}
      >
        <Copy size={15} />
        نسخ
      </button>

    </div>

    <p>{editedText}</p>

    <div className="ai-result-footer">
      تم التحرير بواسطة الذكاء الاصطناعي
    </div>

  </section>

)}
{/* Article Comparison Result */}
{view === 'compare' && editedText && (
  <ArticleComparison
    key={activeKey}
    original={activeArticle.body}
    edited={editedText}
  />
)}

{/* AI Check Result */}

{view === 'check' && checkResult && (

  <section className="ai-results check-result">

    <div className="ai-result-header">

      <h3>
        <ShieldCheck size={22} />
        نتائج فحص الالتزام
      </h3>

    </div>

    <p className="check-target">
      {editedText
        ? 'تم تقييم المقال المحرر'
        : 'تم تقييم المقال الأصلي'}
    </p>

    {/* Compliance Score */}

    <div className="compliance-score">

      <div
  className={`compliance-circle ${
    complianceScore === 100
      ? 'score-high'
      : (complianceScore ?? 0) >= 60
        ? 'score-medium'
        : 'score-low'
  }`}
  style={{
    background: `conic-gradient(
      var(--score-color) ${complianceScore ?? 0}%,
      #e2e8f0 0
    )`,
  }}
>
  <div className="compliance-circle-inner">
    <strong>{complianceScore}%</strong>
  </div>
</div>

      <span>
        نسبة الالتزام بالسياسة التحريرية
      </span>

      <p>
        اجتاز المقال {passedRules} من أصل{' '}
        {checkResult.results.length} قواعد
      </p>

    </div>

    {/* Individual Rule Results */}

    <div className="rule-results">

      {checkResult.results.map((rule) => (

        <div
          className={`rule-item rule-${rule.status}`}
          key={rule.rule_id}
        >

          <div className="rule-header">

            <strong>
  {rule.rule_id} — {RULE_NAMES[rule.rule_id]}
</strong>

            <span className="rule-status">

              {rule.status === 'pass' ? (
                <CheckCircle size={18} />
              ) : (
                <AlertCircle size={18} />
              )}

              {rule.status === 'pass'
                ? 'Pass'
                : 'Fail'}

            </span>

          </div>

          <p>{rule.reason}</p>

        </div>

      ))}

    </div>

    <div className="ai-result-footer">
      تم التقييم بواسطة الذكاء الاصطناعي
    </div>

  </section>

)}


                {view === 'article' && <>
                {/* Article Content with Reading Progress Reference */}

                <div
                  className="article-reading-content"
                  ref={articleContentRef}
                >

                  <p style={{ whiteSpace: 'pre-wrap' }}>

                    {activeArticle.body}

                  </p>

                </div>


                {/* Source for Saved Articles Only */}

                {selectedArticle && (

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

                )}


                </>}
                {/* Close Article Button */}

                <button
                  type="button"
                  className="close-button"
                  onClick={handleCloseArticle}
                >

                  إغلاق المقال

                </button>

              </>

            ) : id !== undefined ? (

              <>

                <p>لم يتم العثور على المقال المطلوب</p>

                <Link to="/" className="close-button">

                  العودة إلى الصفحة الرئيسية

                </Link>

              </>

            ) : (

              <p>

                اختر مقالاً من القائمة لعرض محتواه الكامل،
                أو الصق مقالاً جديداً لمعالجته دون حفظ.

              </p>

            )}

          </article>


          {/* Left Sidebar - AI Tools */}

          {activeArticle && (

            <aside className="ai-sidebar">

              <h2>أدوات التحرير الذكي</h2>


              <section className="ai-tools">


                <div className="ai-action tool-card">
                  <div className="tool-heading">
                    <span className="tool-icon summary-icon"><Sparkles size={18} /></span>
                    <div><h3>الملخص الذكي</h3><p>اختصار المقال إلى جملتين.</p></div>
                  </div>
                  <button className="ai-button summary-button" type="button"
                    onClick={() => handleAI('summary')} disabled={aiLoading !== null}>
                    {aiLoading === 'summary' ? 'جاري التنفيذ...' : 'توليد الملخص'}
                  </button>
                </div>

                <div className="ai-action tool-card">
                  <div className="tool-heading">
                    <span className="tool-icon headlines-icon"><Zap size={18} /></span>
                    <div><h3>العناوين البديلة</h3><p>اقتراح ثلاثة عناوين.</p></div>
                  </div>
                  <button className="ai-button headlines-button" type="button"
                    onClick={() => handleAI('headlines')} disabled={aiLoading !== null}>
                    {aiLoading === 'headlines' ? 'جاري التنفيذ...' : 'توليد العناوين'}
                  </button>
                </div>

                <div className="ai-action tool-card">
                  <div className="tool-heading">
                    <span className="tool-icon social-icon"><Share2 size={18} /></span>
                    <div><h3>التواصل الاجتماعي</h3><p>منشورات لفيسبوك وX وإنستغرام.</p></div>
                  </div>
                  <button className="ai-button social-button" type="button"
                    onClick={() => handleAI('social')} disabled={aiLoading !== null}>
                    {aiLoading === 'social' ? 'جاري التنفيذ...' : 'توليد المنشورات'}
                  </button>
                </div>

                <div className="ai-action tool-card">
                  <div className="tool-heading">
                    <span className="tool-icon edit-icon"><FilePenLine size={18} /></span>
                    <div><h3>التحرير وفق السياسة</h3><p>تحرير النص وفق القواعد الخمس.</p></div>
                  </div>
                  <button className="ai-button edit-button" type="button"
                    onClick={() => handleAI('edit')} disabled={aiLoading !== null}>
                    {aiLoading === 'edit' ? 'جاري التنفيذ...' : 'تحرير المقال'}
                  </button>
                </div>

                <div className="ai-action tool-card">
                  <div className="tool-heading">
                    <span className="tool-icon check-icon"><ShieldCheck size={18} /></span>
                    <div><h3>فحص الالتزام</h3><p>تقييم القواعد وبيان الأسباب.</p></div>
                  </div>
                  <button className="ai-button check-button" type="button"
                    onClick={() => handleAI('check')} disabled={aiLoading !== null}>
                    {aiLoading === 'check' ? 'جاري التنفيذ...' : 'فحص المقال'}
                  </button>
                </div>

                {/* AI Loading Message */}

                {aiLoading && (

                  <p
                    className="ai-loading-message"
                    role="status"
                  >

                    جاري تنفيذ طلب الذكاء الاصطناعي...

                  </p>

                )}


                {/* AI Error Message */}

                {activeKey !== undefined && aiErrors[activeKey] && (

                  <p
                    className="error-message"
                    role="alert"
                  >

                    {aiErrors[activeKey]}

                  </p>

                )}

              </section>

            </aside>

          )}

        </main></>

      )}

    </div>

  )

}

export default App