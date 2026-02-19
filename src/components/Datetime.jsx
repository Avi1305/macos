import React, { useEffect, useState } from 'react'

function formatDate(date) {
  const s = date
    .toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    })
    .replace(/,/g, '')

  const parts = s.split(' ')
  // Expect: [weekday, month, day, time, AM/PM]
  if (parts.length >= 5) {
    const cap = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : t)
    parts[0] = cap(parts[0])
    parts[1] = cap(parts[1])
    return parts.join(' ')
  }

  // Fallback: just return lowercase weekday/month where possible
  return s.charAt(0).toUpperCase() + s.slice(1)
}

const Datetime = () => {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30 * 1000)
    return () => clearInterval(id)
  }, [])

  return <div>{formatDate(now)}</div>
}

export default Datetime