import React, { useEffect, useState } from 'react'
import EventList from './components/EventList'
import EventDetail from './components/EventDetail'
import EventForm from './components/EventForm'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

const App = () => {
  const [events, setEvents] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchEvents = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/events`)
      const data = await res.json()
      setEvents(data)
    } catch (err) {
      console.error('Failed to fetch events', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const handleCreate = async (payload) => {
    try {
      const res = await fetch(`${API_BASE}/api/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Create failed')
      }
      const created = await res.json()
      setEvents(prev => [created, ...prev])
      return { success: true, event: created }
    } catch (e) {
      console.error(e)
      return { success: false, error: e.message }
    }
  }

  return (
    <div className="max-w-5xl mx-auto mt-8 font-sans px-4">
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
            <EventList events={events} loading={loading} onSelect={setSelected} />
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
