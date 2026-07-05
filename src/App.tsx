import React from'react'
import{StandingsTable}from'./components/StandingsTable'
import{TopScorers}from'./components/TopScorers'
import{GoalsChart}from'./components/GoalsChart'
import{RecentMatches}from'./components/RecentMatches'
const App:React.FC=()=>(
<div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
  <header className="bg-blue-700 px-6 py-4 flex items-center gap-3">
    <div><h1 className="text-xl font-black text-white">StarNews Sports Dashboard</h1>
    <p className="text-blue-200 text-xs">Cameroonian Elite One - Season 2025/2026</p></div>
  </header>
  <main className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div className="lg:col-span-2 space-y-6"><StandingsTable/><GoalsChart/><RecentMatches/></div>
    <div><TopScorers/></div>
  </main>
  <footer className="text-center text-xs text-blue-400 py-4">Built by youmbijames-cyber - StarNews Mobile</footer>
</div>)
export default App
