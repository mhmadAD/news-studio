import { useState, useMemo } from 'react'
import { diffWords } from 'diff'
import { GitCompare } from 'lucide-react'

import './ArticleComparison.css'

interface Props {
  original: string
  edited: string
}

type ViewMode = 'diff' | 'original' | 'edited'

export default function ArticleComparison({ original, edited }: Props) {

  const [mode, setMode] = useState<ViewMode>('diff')

  const changes = useMemo(
    () => diffWords(original, edited),
    [original, edited]
  )

  const countWords = (text: string) =>
    text.trim().split(/\s+/).filter(Boolean).length

  const added = changes
    .filter(part => part.added)
    .reduce((total, part) => total + countWords(part.value), 0)

  const removed = changes
    .filter(part => part.removed)
    .reduce((total, part) => total + countWords(part.value), 0)

  return (
    <section className="comparison-card">

      <div className="comparison-header">
        <GitCompare size={22} />
        <h3>مقارنة المقال</h3>
        <span>Smart Diff</span>
      </div>

      <div className="comparison-tabs">
        <button
          type="button"
          className={mode === 'diff' ? 'selected' : ''}
          onClick={() => setMode('diff')}
        >
          المقارنة
        </button>

        <button
          type="button"
          className={mode === 'original' ? 'selected' : ''}
          onClick={() => setMode('original')}
        >
          النص الأصلي
        </button>

        <button
          type="button"
          className={mode === 'edited' ? 'selected' : ''}
          onClick={() => setMode('edited')}
        >
          النص المحرر
        </button>
      </div>

      <div className="comparison-stats">
        <span className="comparison-added-count">
          + {added} كلمات مضافة
        </span>

        <span className="comparison-removed-count">
          - {removed} كلمات محذوفة
        </span>
      </div>

      {original === edited && (
        <p className="comparison-no-changes">
          لم يتم إجراء أي تعديلات على المقال.
        </p>
      )}

      <div className="comparison-content">

        {mode === 'original' && original}

        {mode === 'edited' && edited}

        {mode === 'diff' && changes.map((part, index) => (
          <span
            key={index}
            className={
              part.added
                ? 'comparison-added'
                : part.removed
                  ? 'comparison-removed'
                  : 'comparison-unchanged'
            }
          >
            {part.value}
          </span>
        ))}

      </div>

      <div className="comparison-footer">
        <span>المقارنة النصية المحلية</span>
        <span>لا تتطلب استدعاء AI API</span>
      </div>

    </section>
  )
}