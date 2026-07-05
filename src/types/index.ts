export interface Team{id:string;name:string;played:number;won:number;drawn:number;lost:number;gf:number;ga:number;points:number;form:('W'|'D'|'L')[]}
export interface Player{id:string;name:string;team:string;goals:number;assists:number;appearances:number}
export interface Match{id:string;homeTeam:string;awayTeam:string;homeScore:number|null;awayScore:number|null;date:string;round:number;status:'played'|'upcoming'|'live'}
