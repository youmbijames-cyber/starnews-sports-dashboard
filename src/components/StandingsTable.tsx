import React from'react'
import{teams}from'../data/mockData'
const fc=(r:'W'|'D'|'L')=>r==='W'?'bg-green-500':r==='D'?'bg-yellow-400':'bg-red-500'
export const StandingsTable:React.FC=()=>(
<div className="bg-white rounded-xl shadow p-4">
  <h2 className="text-lg font-bold mb-3">League Standings</h2>
  <table className="w-full text-sm"><thead><tr className="text-gray-500 border-b">
    <th className="text-left py-2">#</th><th className="text-left">Team</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th><th>Form</th>
  </tr></thead><tbody>
  {teams.map((t,i)=>(
    <tr key={t.id} className="border-b hover:bg-gray-50">
      <td className="py-2 text-gray-400">{i+1}</td><td className="font-medium">{t.name}</td>
      <td className="text-center">{t.played}</td><td className="text-center text-green-600">{t.won}</td>
      <td className="text-center text-yellow-500">{t.drawn}</td><td className="text-center text-red-500">{t.lost}</td>
      <td className="text-center">{t.gf-t.ga>0?`+${t.gf-t.ga}`:t.gf-t.ga}</td>
      <td className="text-center font-bold text-blue-700">{t.points}</td>
      <td className="pl-2"><div className="flex gap-1">{t.form.map((r,j)=>(
        <span key={j} className={`w-5 h-5 rounded-full text-white text-xs flex items-center justify-center font-bold ${fc(r)}`}>{r}</span>
      ))}</div></td>
    </tr>
  ))}</tbody></table>
</div>)
