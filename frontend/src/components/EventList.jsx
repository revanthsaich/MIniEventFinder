import React from 'react'

const EventList = ({ events = [], loading = false, onSelect = () => {} }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-semibold text-sand-900">Events</h2>
        <div className="text-sm text-sand-600">{loading ? 'Loading...' : `${events.length}`}</div>
      </div>

      {events.length === 0 && !loading ? (
        <div className="text-slate-500">No events yet. Create one on the right.</div>
      ) : null}

      <ul className="space-y-3 mt-2">
        {events.map((e) => (
          <li key={e.id} onClick={() => onSelect(e)} className="p-3 border border-sand-200 rounded-lg hover:shadow-lg hover:ring-1 hover:ring-accent/20 cursor-pointer bg-white" >
            <div className="flex justify-between items-center">
              <strong className="text-sand-900">{e.title}</strong>
              <small className="text-sand-600">{new Date(e.date).toLocaleString()}</small>
            </div>
            <div className="text-sand-600 mt-2 text-sm">{e.location} · {e.currentParticipants}/{e.maxParticipants}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default EventList
