import React from 'react'

const Toast = ({ item, onDismiss }) => {
  const color = item.type === 'error' ? 'bg-red-600' : item.type === 'success' ? 'bg-emerald-600' : 'bg-slate-700'
  return (
    <div className={`rounded-md shadow-lg text-white px-4 py-2 ${color} flex items-center justify-between space-x-4`}>
      <div className="text-sm">{item.message}</div>
      <button onClick={() => onDismiss(item.id)} className="text-white/80 hover:text-white ml-3">✕</button>
    </div>
  )
}

const Toasts = ({ items = [], onDismiss = () => {} }) => {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {items.map(it => <Toast key={it.id} item={it} onDismiss={onDismiss} />)}
    </div>
  )
}

export default Toasts
