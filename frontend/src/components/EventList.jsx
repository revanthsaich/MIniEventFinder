import React from 'react'

// Haversine formula to compute kilometers between two coords
function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (v) => (v * Math.PI) / 180
  const R = 6371 // km
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

const EventList = ({ events = [], loading = false, onSelect = () => {}, userLocation = null }) => {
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
        {events.map((e) => {
          let distanceLabel = null
          if (userLocation && e.latitude != null && e.longitude != null) {
            const km = haversineKm(userLocation.latitude, userLocation.longitude, e.latitude, e.longitude)
            distanceLabel = `${km < 1 ? `${Math.round(km * 1000)}m` : `${km.toFixed(1)} km`}`
          }
          return (
            <li key={e.id} onClick={() => onSelect(e)} className="p-3 border border-sand-200 rounded-lg hover:shadow-lg hover:ring-1 hover:ring-accent/20 cursor-pointer bg-white" >
              <div className="flex justify-between items-center">
                <div>
                  <strong className="text-sand-900">{e.title}</strong>
                  <div className="text-xs text-sand-500">{e.location}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-sand-600">{new Date(e.date).toLocaleString()}</div>
                  {distanceLabel ? <div className="text-xs text-sand-500 mt-1">{distanceLabel}</div> : null}
                </div>
              </div>
              <div className="text-sand-600 mt-2 text-sm">{e.currentParticipants}/{e.maxParticipants} participants</div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default EventList
