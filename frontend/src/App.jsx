import React, { useEffect, useState } from 'react'
import EventList from './components/EventList'
import EventDetail from './components/EventDetail'
import EventForm from './components/EventForm'
import Toasts from './components/Toasts'
import LoadingOverlay from './components/LoadingOverlay'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

const App = () => {
  const [events, setEvents] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(false)
  const [fetchError, setFetchError] = useState(null)
  // createError is handled via toasts now
  const [toasts, setToasts] = useState([])
  const [search, setSearch] = useState('')
  const [locationFilter, setLocationFilter] = useState('')
  const [userLocation, setUserLocation] = useState(null)
  const [geoError, setGeoError] = useState(null)

  const fetchEvents = async () => {
    setLoading(true)
    setFetchError(null)
    try {
      const res = await fetch(`${API_BASE}/api/events`)
      if (!res.ok) throw new Error('Failed to load events')
      const data = await res.json()
      setEvents(data)
    } catch (err) {
      console.error('Failed to fetch events', err)
      const msg = err.message || String(err)
      setFetchError(msg)
      showToast(msg, 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Toast helpers
  const showToast = (message, type = 'info', timeout = 4000) => {
    const id = Date.now() + Math.random().toString(36).slice(2, 9)
    const t = { id, message, type }
    setToasts(prev => [t, ...prev])
    if (timeout) setTimeout(() => setToasts(prev => prev.filter(x => x.id !== id)), timeout)
  }

  const dismissToast = (id) => setToasts(prev => prev.filter(x => x.id !== id))

  // Ask for user's location once on mount (non-blocking)
  useEffect(() => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation not supported')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
      (err) => {
        console.info('Geolocation denied or failed', err)
        setGeoError('Location unavailable')
      },
    )
  }, [])

  const handleCreate = async (payload) => {
    try {
      const res = await fetch(`${API_BASE}/api/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || 'Create failed')
      }
      const created = await res.json()
      setEvents(prev => [created, ...prev])
      showToast('Event created', 'success')
      return { success: true, event: created }
    } catch (e) {
      console.error(e)
      const msg = e.message || String(e)
      showToast(msg, 'error')
      return { success: false, error: e.message }
    }
  }

  // client-side filtering
  const filtered = events.filter(e => {
    const term = search.trim().toLowerCase()
    if (term) {
      const inTitle = e.title && e.title.toLowerCase().includes(term)
      const inDesc = e.description && e.description.toLowerCase().includes(term)
      if (!inTitle && !inDesc) return false
    }
    if (locationFilter) {
      if (!e.location || !e.location.toLowerCase().includes(locationFilter.toLowerCase())) return false
    }
    return true
  })

  return (
    <div className="max-w-5xl mx-auto mt-8 font-sans px-4 relative">
      <Toasts items={toasts} onDismiss={dismissToast} />
      <LoadingOverlay open={loading} />
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-sand-900">Mini Event Finder</h1>
          <div className="text-sm text-sand-600">In-memory demo</div>
        </div>
        <div className="text-sm text-sand-700">{events.length} events</div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        <main className="">
          <div className="bg-sand-100 p-4 rounded-lg shadow-sm">
            <div className="mb-3 flex gap-2">
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search title or description" className="flex-1 rounded border px-3 py-2 text-sm" />
              <input value={locationFilter} onChange={e => setLocationFilter(e.target.value)} placeholder="Filter location" className="w-48 rounded border px-3 py-2 text-sm" />
            </div>

            <EventList events={filtered} loading={loading} onSelect={setSelected} userLocation={userLocation} />
            {fetchError ? <div className="mt-3 text-sm text-red-600">{fetchError}</div> : null}
            {geoError ? <div className="mt-2 text-sm text-sand-600">{geoError}</div> : null}
          </div>
        </main>

        <aside className="w-full lg:w-80">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-sand-200">
            <h3 className="text-lg font-medium mb-3">Create event</h3>
            <EventForm onCreate={handleCreate} />
          </div>

          <div className="mt-4 bg-white p-4 rounded-lg shadow-sm border border-sand-200">
            <h4 className="text-sm font-medium mb-2">Details</h4>
            {selected ? (
              <EventDetail event={selected} />
            ) : (
              <div className="text-slate-500">Select an event to see details</div>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

export default App
