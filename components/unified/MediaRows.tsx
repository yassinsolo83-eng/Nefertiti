import type { ReactNode } from 'react'
import s from './layout.module.css'

export type MediaRow = { key: string; media?: ReactNode; body: ReactNode }

// Picture beside text, changing sides row by row. On phones the picture sits above its text.
export default function MediaRows({ rows }: { rows: MediaRow[] }) {
  return (
    <div className={s.rows}>
      {rows.map((row) => (
        <article className={s.row} key={row.key}>
          {row.media && <div className={s.media}>{row.media}</div>}
          <div className={s.text}>{row.body}</div>
        </article>
      ))}
    </div>
  )
}
