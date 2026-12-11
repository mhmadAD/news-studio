import { useState, useEffect } from 'react'
import { BrainCircuit, ChevronDown, ChevronUp } from 'lucide-react'
import { classifyArticle } from './mlService'

import type {
  ArticleCategory,
  ClassificationResponse
} from './types'

import './ArticleClassification.css'

interface Props {
  title: string
  body: string
}

const CATEGORY_NAMES: Record<ArticleCategory, string> = {
  Politics: 'سياسة',
  Sports: 'رياضة',
  Technology: 'تكنولوجيا'
}

const CATEGORY_COLORS: Record<ArticleCategory, string> = {
  Politics: '#2563eb',
  Sports: '#16a34a',
  Technology: '#9333ea'
}

export default function ArticleClassification({ title, body }: Props) {

  const [result, setResult] = useState<ClassificationResponse | null>(null)
  const [error, setError] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    let cancelled = false

    classifyArticle(title, body)
      .then(data => {
        if (!cancelled) setResult(data)
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })

    return () => {
      cancelled = true
    }
  }, [title, body])

  return (
    <section className="classification-card">

      <button
        type="button"
        className="classification-toggle"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <BrainCircuit size={19} />

        <span>التصنيف الذكي</span>

        <span
          className="classification-category"
          style={{
            color: result
              ? CATEGORY_COLORS[result.category]
              : undefined
          }}
        >
          {error
            ? 'تعذر التصنيف'
            : result
              ? CATEGORY_NAMES[result.category]
              : 'جاري التصنيف...'}
        </span>

        {expanded
          ? <ChevronUp size={18} />
          : <ChevronDown size={18} />}
      </button>

      {expanded && (
        <div className="classification-details">

          {error ? (
            <p>تعذر تصنيف المقال حالياً.</p>
          ) : !result ? (
            <p>جاري تصنيف المقال...</p>
          ) : (
            <>
              {(Object.keys(CATEGORY_NAMES) as ArticleCategory[]).map(category => (
                <div className="classification-item" key={category}>

                  <div className="classification-label">
                    <span>{CATEGORY_NAMES[category]}</span>
                    <strong>{result.probabilities[category]}%</strong>
                  </div>

                  <div className="classification-track">
                    <div
                      className="classification-fill"
                      style={{
                        width: `${result.probabilities[category]}%`,
                        backgroundColor: CATEGORY_COLORS[category]
                      }}
                    />
                  </div>

                </div>
              ))}

              <div className="classification-footer">
                <span>Logistic Regression + TF-IDF</span>
                <small>نموذج أولي — التصنيف تقديري</small>
              </div>
            </>
          )}

        </div>
      )}

    </section>
  )
}