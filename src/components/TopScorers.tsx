import React from'react'
import{topScorers}from'../data/mockData'
export const TopScorers:React.FC=()=>(
<div className="bg-white rounded-xl shadow p-4">
  <h2 className="text-lg font-bold mb-3">Top Scorers</h2>
  <div className="space-y-3">{topScorers.map((p,i)=>(
    <div key={p.id} className="flex items-center gap-3">
      <span className="text-xl font-black text-gray-200 w-6">{i+1}</span>
      <div className="flex-1"><p className="font-semibold text-sm">{p.name}</p><p className="text-xs text-gray-500">{p.team}</p></div>
      <div className="text-right"><p className="font-bold text-blue-600 text-lg">{p.goals}</p><p className="text-xs text-gray-400">{p.assists} ast</p></div>
    </div>
  ))}</div>
</div>)
