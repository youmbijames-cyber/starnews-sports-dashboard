import React from'react'
import{BarChart,Bar,XAxis,YAxis,CartesianGrid,Tooltip,Legend,ResponsiveContainer}from'recharts'
import{goalsPerRound}from'../data/mockData'
export const GoalsChart:React.FC=()=>(
<div className="bg-white rounded-xl shadow p-4">
  <h2 className="text-lg font-bold mb-3">Goals per Round</h2>
  <ResponsiveContainer width="100%" height={220}>
    <BarChart data={goalsPerRound}>
      <CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="round" tick={{fontSize:11}}/><YAxis tick={{fontSize:11}}/>
      <Tooltip/><Legend/>
      <Bar dataKey="home" fill="#3b82f6" name="Home" radius={[4,4,0,0]}/>
      <Bar dataKey="away" fill="#f97316" name="Away" radius={[4,4,0,0]}/>
    </BarChart>
  </ResponsiveContainer>
</div>)
