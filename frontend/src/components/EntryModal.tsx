import { X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { createEntry, deleteEntry, updateEntry, type WidgetEntry } from '../api/widgets'
import AmountInput from './AmountInput'

interface EntryModalProps {
  widgetId: number
  /** null = nowy wpis, WidgetEntry = edycja istniejącego */
  entry: WidgetEntry | null
  /** false = zwykłe pole: dla użytkownika to sama kwota, bez opisu, daty i usuwania wpisu */
  isTableEntry: boolean
  nextPosition: number
  onClose: () => void
  /** Po zapisie/usunięciu rodzic po prostu odświeża dane zakładki */
  onChanged: () => void
}

export default function EntryModal({ widgetId, entry, isTableEntry, nextPosition, onClose, onChanged }: EntryModalProps) {
  const [label, setLabel] = useState(entry?.label ?? '')
  const [amount, setAmount] = useState(entry?.amount ?? '')
  const [entryDate, setEntryDate] = useState(entry?.entry_date ?? new Date().toISOString().slice(0, 10))
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setBusy(true)
    try {
      if (entry) {
        await updateEntry(
          entry.id,
          isTableEntry ? { label, amount, entry_date: entryDate } : { amount },
        )
      } else {
        await createEntry(widgetId, {
          label: isTableEntry ? label : undefined,
          amount,
          entry_date: entryDate,
          position: nextPosition,
        })
      }
      onChanged()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nie udało się zapisać wpisu')
      setBusy(false)
    }
  }

  async function handleDelete() {
    if (!entry) return
    setBusy(true)
    try {
      await deleteEntry(entry.id)
      onChanged()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nie udało się usunąć wpisu')
      setBusy(false)
    }
  }

  return (
    <div className="scrim" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 380 }} onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{!isTableEntry ? 'Edytuj kwotę' : entry ? 'Edytuj wpis' : 'Nowy wpis'}</h2>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Zamknij">
            <X size={14} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-body">
          {isTableEntry && (
            <label className="field" style={{ marginTop: 18 }}>
              <span className="text-label">Opis</span>
              <input
                type="text"
                className="input"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="np. Zakupy"
                autoFocus
              />
            </label>
          )}

          <div style={{ display: 'flex', gap: 10, marginTop: isTableEntry ? 12 : 18 }}>
            <label className="field" style={{ flex: 1 }}>
              <span className="text-label">Kwota</span>
              <AmountInput value={amount} onChange={setAmount} required autoFocus={!isTableEntry} placeholder="" />
            </label>
            {isTableEntry && (
              <label className="field" style={{ flex: 1 }}>
                <span className="text-label">Data</span>
                <input
                  type="date"
                  className="input"
                  value={entryDate}
                  onChange={(e) => setEntryDate(e.target.value)}
                  required
                />
              </label>
            )}
          </div>

          {error && (
            <span style={{ display: 'block', marginTop: 14, color: '#e5484d', fontSize: 13 }}>{error}</span>
          )}
          </div>

          <div className="modal-actions" style={{ display: 'flex', justifyContent: 'space-between', gap: 9, flexWrap: 'wrap' }}>
            {isTableEntry && entry && (
              <button type="button" className="btn-danger" onClick={handleDelete} disabled={busy}>
                Usuń wpis
              </button>
            )}
            <div style={{ display: 'flex', gap: 9, marginLeft: 'auto' }}>
              <button type="button" className="btn-ghost" onClick={onClose}>
                Anuluj
              </button>
              <button type="submit" className="btn-cta" style={{ width: 'auto', padding: '11px 17px' }} disabled={busy}>
                Zapisz
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
