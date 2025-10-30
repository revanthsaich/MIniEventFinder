import React from 'react'

const EventDetail = ({ event }) => {
  if (!event) return null
  return (
    <div className="text-sm text-sand-800">
      <h4 className="text-lg font-semibold mb-1 text-sand-900">{event.title}</h4>
      <div className="text-sand-600 text-xs">{new Date(event.date).toLocaleString()}</div>
      <p className="mt-3 text-sand-700">{event.description}</p>
      <div className="mt-3 text-sand-800"><strong className="mr-1">Location:</strong> {event.location}</div>
      {event.latitude != null && event.longitude != null ? (
        <div className="mt-2 text-sand-700"><strong className="mr-1">Coordinates:</strong> {event.latitude}, {event.longitude}</div>
      ) : null}
      <div className="mt-2 text-sand-800"><strong className="mr-1">Participants:</strong> {event.currentParticipants}/{event.maxParticipants}</div>
      <div className="mt-3 text-xs text-sand-500">Created: {new Date(event.createdAt).toLocaleString()}</div>
    </div>
  )
}

export default EventDetail
