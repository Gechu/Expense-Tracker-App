import { Clock } from 'lucide-react'
import { formatDateTime } from '../lib/format'

/** Stały kafelek na początku strony głównej - nie jest pinem, więc nie da się
 * go usunąć, przesunąć ani kliknąć. Pokazuje moment ostatniej zmiany danych
 * (backend: User.last_change_at). */
export default function LastChangeCard({ lastChangeAt, color }: { lastChangeAt: string | null; color: string }) {
  const changed = lastChangeAt ? formatDateTime(lastChangeAt) : null

  return (
    <div className="panel field-card">
      <div className="field-card-header">
        <span className="tab-dot" style={{ background: color, width: 8, height: 8 }} />
        <span className="field-title">Ostatnia zmiana</span>
        <Clock size={14} style={{ flex: 'none', color: 'var(--text-faint)' }} />
      </div>

      <span className="field-value-big">{changed ? changed.date : '—'}</span>
      <span className="text-meta" style={{ display: 'block', marginTop: 6 }}>
        {changed ? `godz. ${changed.time}` : 'brak zmian'}
      </span>
    </div>
  )
}
