import React, { useState } from 'react'

const defaultState = {
  title: '',
  description: '',
  location: '',
  date: '',
  maxParticipants: 10,
  latitude: '',
  longitude: '',
}

const EventForm = ({ onCreate }) => {
  const [form, setForm] = useState(defaultState)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)

  const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    // basic client-side validation
    if (!form.title || !form.location || !form.date || !form.maxParticipants) {
      setError('Please fill title, location, date and maxParticipants')
      return
    }
    setBusy(true)
    const payload = {
      title: form.title,
      description: form.description,
      location: form.location,
      date: new Date(form.date).toISOString(),
      maxParticipants: Number(form.maxParticipants),
    }
    // include optional coords if provided
    if (form.latitude) payload.latitude = Number(form.latitude)
    if (form.longitude) payload.longitude = Number(form.longitude)
    const res = await onCreate(payload)
    setBusy(false)
    if (!res.success) {
      setError(res.error || 'Create failed')
      return
    }
    setForm(defaultState)
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="block text-sm text-slate-700">Title</label>
        <input value={form.title} onChange={e => update('title', e.target.value)} className="mt-1 block w-full rounded border px-3 py-2 text-sm" />
      </div>

      <div>
        <label className="block text-sm text-slate-700">Location</label>
        <input value={form.location} onChange={e => update('location', e.target.value)} className="mt-1 block w-full rounded border px-3 py-2 text-sm" />
      </div>

      <div>
        <label className="block text-sm text-slate-700">Date & time</label>
        <input type="datetime-local" value={form.date} onChange={e => update('date', e.target.value)} className="mt-1 block w-full rounded border px-3 py-2 text-sm" />
      </div>

      <div>
        <label className="block text-sm text-slate-700">Max participants</label>
        <input type="number" min={0} value={form.maxParticipants} onChange={e => update('maxParticipants', e.target.value)} className="mt-1 block w-full rounded border px-3 py-2 text-sm" />
      </div>

      <div>
        <label className="block text-sm text-slate-700">Description</label>
        <textarea value={form.description} onChange={e => update('description', e.target.value)} rows={3} className="mt-1 block w-full rounded border px-3 py-2 text-sm" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-sm text-slate-700">Latitude (optional)</label>
          <input value={form.latitude} onChange={e => update('latitude', e.target.value)} className="mt-1 block w-full rounded border px-3 py-2 text-sm" placeholder="e.g. 37.7749" />
        </div>
        <div>
          <label className="block text-sm text-slate-700">Longitude (optional)</label>
          <input value={form.longitude} onChange={e => update('longitude', e.target.value)} className="mt-1 block w-full rounded border px-3 py-2 text-sm" placeholder="e.g. -122.4194" />
        </div>
      </div>

      {error ? <div className="text-sm text-red-600">{error}</div> : null}

      <div>
        <button
          type="submit"
          disabled={busy}
          className="bg-accent text-black px-4 py-2 rounded hover:bg-accent-700 focus:outline-none focus:ring-2 focus:ring-accent/30 disabled:opacity-60 shadow-sm"
        >
          {busy ? 'Creating…' : 'Create'}
        </button>
      </div>
    </form>
  )
}

export default EventForm
