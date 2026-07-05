import React from'react'
import{recentMatches}from'../data/mockData'
export const RecentMatches:React.FC=()=>(
<div className="bg-white rounded-xl shadow p-4">
  <h2 className="text-lg font-bold mb-3">Fixtures and Results</h2>
  <div className="space-y-2">{recentMatches.map(m=>(
    <div key={m.id} className="flex items-center justify-between text-sm border-b pb-2">
      <span className="flex-1 text-right font-medium">{m.homeTeam}</span>
      <span className="mx-3 px-3 py-1 rounded-lg bg-gray-100 font-bold min-w-16 text-center">
        {m.status==='played'?`${m.homeScore} - ${m.awayScore}`:m.date.slice(5)}
      </span>
      <span className="flex-1 font-medium">{m.awayTeam}</span>
      <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${m.status==='played'?'bg-green-100 text-green-700':'bg-blue-100 text-blue-600'}`}>
        {m.status==='played'?'FT':'R'+m.round}
      </span>
    </div>
  ))}</div>
</div>)
