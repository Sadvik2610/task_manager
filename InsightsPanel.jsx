import React from 'react'

export default function InsightsPanel({ summary }){
  return (
    <div className="card">
      <h2>Smart Insights</h2>
      <div>{summary || 'Loading insights...'}</div>
    </div>
  )
}
