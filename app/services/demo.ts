export const demoNumber = '01571816'

const drivers = new Map([
  [demoNumber, {name:'Arnaud Koudjo', plate:'BJ 6158 TM', model:'Bajaj Boxer 100', color:'Noir', since:2021, area:'Akpakpa'}],
  ['01234567', {name:'Joël Agossou', plate:'BJ 4821 RB', model:'Bajaj Boxer 150', color:'Bleu nuit', since:2019, area:'Fidjrossè'}],
  ['823691', {name:'Serge Dossou', plate:'BJ 7352 CY', model:'Haojue HJ125', color:'Rouge', since:2016, area:'Dantokpa'}],
  ['01742836', {name:'Koffi Soglo', plate:'BJ 2194 GP', model:'TVS HLX 125', color:'Gris', since:2023, area:'Cadjèhoun'}]
])

export type Driver = NonNullable<ReturnType<typeof drivers.get>>

export function lookup(number: string) {
  if (!/^(?:[0-9]{6}|01[0-9]{6})$/.test(number)) return { error: 'Format invalide. Saisissez 6 chiffres ou 8 chiffres commençant par 01.' }
  const driver = drivers.get(number)
  return driver ? {driver} : {error:'Numéro introuvable dans la démo'}
}

export interface Incident {
  number: string
  date: string
  time: string
  location: string
  facts: string
}
export type Report = Incident & { reference: string, created: number }
const prefix = 'monzem.report.'

export function saveIncident(incident: Incident): Report {
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  const reference = 'MZ-' + Array.from(bytes, n => n.toString(16).padStart(2,'0')).join('').toUpperCase()
  const report = {...incident, reference, created:Date.now()}
  localStorage.setItem(prefix + reference, JSON.stringify(report))
  return report
}

export function listReports(): Report[] {
  return Object.keys(localStorage).filter(key => key.startsWith(prefix))
    .map(key => JSON.parse(localStorage.getItem(key)!))
    .sort((a,b) => b.created - a.created)
}
