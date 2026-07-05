import{Team,Player,Match}from'../types'
export const teams:Team[]=[
  {id:'1',name:'Canon Yaoundé',played:30,won:20,drawn:6,lost:4,gf:58,ga:24,points:66,form:['W','W','D','W','W']},
  {id:'2',name:'Coton Sport',played:30,won:19,drawn:5,lost:6,gf:52,ga:28,points:62,form:['W','D','W','L','W']},
  {id:'3',name:'PWD Bamenda',played:30,won:15,drawn:8,lost:7,gf:44,ga:32,points:53,form:['D','W','W','D','L']},
  {id:'4',name:'Eding Sport',played:30,won:13,drawn:9,lost:8,gf:38,ga:35,points:48,form:['L','D','W','W','D']},
  {id:'5',name:'Astres FC',played:30,won:12,drawn:8,lost:10,gf:35,ga:38,points:44,form:['W','L','D','W','L']},
]
export const topScorers:Player[]=[
  {id:'1',name:'Stephane Mboma',team:'Canon Yaoundé',goals:22,assists:7,appearances:29},
  {id:'2',name:'Ali Maeva',team:'Coton Sport',goals:18,assists:5,appearances:30},
  {id:'3',name:'David Nkemba',team:'PWD Bamenda',goals:15,assists:9,appearances:28},
  {id:'4',name:'Roger Ateba',team:'Eding Sport',goals:13,assists:4,appearances:30},
  {id:'5',name:'Jean-Pierre Foe Jr',team:'Astres FC',goals:12,assists:6,appearances:27},
]
export const recentMatches:Match[]=[
  {id:'1',homeTeam:'Canon Yaoundé',awayTeam:'Coton Sport',homeScore:2,awayScore:1,date:'2026-06-28',round:30,status:'played'},
  {id:'2',homeTeam:'PWD Bamenda',awayTeam:'Astres FC',homeScore:1,awayScore:1,date:'2026-06-28',round:30,status:'played'},
  {id:'3',homeTeam:'Coton Sport',awayTeam:'PWD Bamenda',homeScore:null,awayScore:null,date:'2026-07-05',round:31,status:'upcoming'},
  {id:'4',homeTeam:'Canon Yaoundé',awayTeam:'Eding Sport',homeScore:null,awayScore:null,date:'2026-07-05',round:31,status:'upcoming'},
]
export const goalsPerRound=Array.from({length:10},(_,i)=>({round:i+21,home:Math.floor(Math.random()*5)+3,away:Math.floor(Math.random()*4)+2}))
