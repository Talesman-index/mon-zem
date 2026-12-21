<script setup lang="ts">
import { ArrowRight, ArrowLeft, Download, ScanLine, ShieldCheck, FilePenLine, Search, TriangleAlert, Copy, Check, Menu, X, Users, BookOpen, CircleCheck, ChevronDown } from 'lucide-vue-next'
import { demoNumber, lookup, saveIncident, listReports, type Report } from './services/demo'

const slides = [
  {title:'Repérez le', accent:'numéro', icon:ScanLine, text:'Le numéro du Zémidjan est inscrit au dos de son maillot jaune, juste sous la mention « NPC ».'},
  {title:'Vérifiez avant', accent:'de monter', icon:ShieldCheck, text:'Saisissez le numéro du maillot, puis comparez l’immatriculation de la fiche avec la plaque de la moto.'},
  {title:'Signalez un', accent:'incident', icon:FilePenLine, text:'Décrivez les faits, même sans numéro de maillot. Conservez la référence obtenue après l’enregistrement.'}
]
type Screen = 'intro'|'search'|'report'|'saved'|'agent'
const step = ref(0)
const slide = computed(()=>slides[step.value]!)
const screen = ref<Screen>('intro')
const menu = ref(false)
const number = ref('')
const result = ref<ReturnType<typeof lookup>>()
const jerseyInput = ref<HTMLInputElement>()
function verify(value:string){
  number.value=value
  result.value=lookup(value)
  if(result.value.driver) jerseyInput.value?.blur()
}
const blank = () => ({number:'',date:'',time:'',location:'',facts:''})
const form = ref(blank())
const reports = ref<Report[]>([])
const saved = ref('')
const copied = ref('')
const error = ref('')
const today = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Porto-Novo'}).format(new Date())
const displayDate = (date:string) => new Date(date+'T12:00').toLocaleDateString('fr-FR',{dateStyle:'long'})
function refresh(){
  try { reports.value = listReports() }
  catch { error.value = 'Impossible de lire les signalements dans ce navigateur.' }
}
function go(next:Screen){
  menu.value=false
  error.value=''
  screen.value=next
  if(next==='intro') step.value=0
  if(next==='search') {
    try { localStorage.setItem('monzem.tour','done') } catch {}
  }
  if(next==='agent') refresh()
  if(next==='report') form.value={...blank(),number:number.value}
  window.scrollTo(0,0)
}
function submit(){
  if(!form.value.location.trim() || !form.value.facts.trim()){
    error.value='Précisez le lieu et les faits.'
    return
  }
  try {
    saved.value=saveIncident(form.value).reference
    copied.value=''
    go('saved')
  } catch { error.value='Enregistrement impossible. Vérifiez que le stockage local est autorisé.' }
}
async function copy(){
  try {await navigator.clipboard.writeText(saved.value); copied.value='Référence copiée'}
  catch {copied.value='Sélectionnez la référence pour la copier manuellement.'}
}
function sync(){if(screen.value==='agent') refresh()}
onMounted(()=>{
  try {if(localStorage.getItem('monzem.tour')) go('search')} catch {}
  window.addEventListener('storage',sync)
})
onUnmounted(()=>window.removeEventListener('storage',sync))
</script>

<template>
  <div class="shell" @keydown.esc="menu=false" @click="menu=false">
    <header>
      <button class="brand" @click="go('search')"><img src="/casque.svg" alt="">Mon Zem</button>
      <div class="ml-auto flex items-center gap-4">
        <span class="badge"><i/>Mode démo</span>
        <button aria-label="Menu" :aria-expanded="menu" class="menu" @click.stop="menu=!menu"><component :is="menu?X:Menu" /></button>
      </div>
      <nav v-if="menu">
        <button v-if="$pwa?.showInstallPrompt" @click="$pwa.install()"><Download/>Installer Mon Zem</button>
        <button @click="go('search')"><Search/>Vérifier un numéro</button>
        <button @click="go('report')"><TriangleAlert/>Signaler un incident</button>
        <button @click="go('agent')"><Users/>Vue agent</button>
        <button @click="go('intro')"><BookOpen/>Revoir le guide</button>
      </nav>
    </header>

    <main>
      <section v-if="screen==='intro'" class="panel intro">
        <Street :step="step"/>
        <div class="content">
          <div class="flex items-center justify-between">
            <div class="dots">
              <button v-for="(_,i) in slides" :key="i" :aria-label="'Étape '+(i+1)" :aria-current="i===step?'step':undefined" @click="step=i"><i/></button>
            </div>
            <button v-if="step<2" class="skip" @click="go('search')">Passer</button>
          </div>
          <div :key="step" class="copy" aria-live="polite">
            <div class="symbol"><component :is="slide.icon" :size="28"/></div>
            <h1>{{slide.title}} <br><span>{{slide.accent}}</span></h1>
            <p>{{slide.text}}</p>
          </div>
          <div class="flex gap-3">
            <button v-if="step" class="back" aria-label="Étape précédente" @click="step--"><ArrowLeft/></button>
            <button class="primary" @click="step===2?go('search'):step++">{{step===2?'Vérifier un numéro':'Suivant'}}<ArrowRight :size="21"/></button>
          </div>
        </div>
      </section>

      <section v-else-if="screen==='search'" class="panel search">
        <Street :step="-1" :jersey="result?.driver ? number : undefined" :plate="result?.driver?.plate"/>
        <div class="content">
          <h1>{{ result?.driver ? 'Fiche du conducteur' : 'Vérifier un numéro' }}</h1>
          <p v-if="!result?.driver">Comparez l’immatriculation de la fiche avec la plaque de la moto avant de monter.</p>
          <form @submit.prevent="verify(number)">
            <div class="relative"><label for="jersey" class="block">Numéro du maillot</label>
              <button v-if="result?.driver" type="button" class="change" @click="jerseyInput?.focus(); jerseyInput?.select()">Modifier</button>
              <input id="jersey" ref="jerseyInput" v-model="number" inputmode="numeric" autocomplete="off" :placeholder="`Ex. ${demoNumber}`" @input="result=undefined">
            </div>
            <small v-if="!result?.driver">6 chiffres ou 8 chiffres commençant par 01.</small>
            <button v-if="!result?.driver" type="button" class="demo-example" @click="verify(demoNumber)">
              Essayer la démo avec le {{ demoNumber }}
            </button>
            <div aria-live="polite">
              <p v-if="result?.error" class="error">{{ result.error }}</p>
              <DriverCard v-if="result?.driver" :driver="result.driver"/>
            </div>
            <button v-if="!result?.driver" class="primary"><Search :size="20"/>Vérifier</button>
          </form>
          <button class="secondary" @click="go('report')"><TriangleAlert :size="20"/>Signaler un incident</button>
          <small>Fiches fictives. Les signalements restent dans ce navigateur.</small>
        </div>
      </section>

      <section v-else class="panel single">
        <button class="return" @click="go('search')"><ArrowLeft :size="18"/>Retour à la vérification</button>
        <template v-if="screen==='report'">
          <h1>Signaler un incident</h1>
          <p>Essai uniquement. Utilisez des données fictives. Le signalement reste dans ce navigateur, sans envoi aux autorités.</p>
          <form @submit.prevent="submit">
            <label>Numéro du maillot <span>(facultatif)</span><input v-model="form.number" inputmode="numeric" placeholder="Même si le numéro est incomplet"></label>
            <div class="grid grid-cols-2 gap-3">
              <label>Date<input v-model="form.date" type="date" required :max="today()"></label>
              <label>Heure approximative<input v-model="form.time" type="time" required></label>
            </div>
            <label>Lieu<input v-model="form.location" required placeholder="Quartier ou point de repère"></label>
            <label>Faits<textarea v-model="form.facts" required rows="3" placeholder="Que s’est-il passé ?"/></label>
            <button class="primary">Enregistrer le signalement<ArrowRight :size="20"/></button>
          </form>
        </template>
        <template v-if="screen==='saved'">
          <CircleCheck class="text-green-700 my-4" :size="42"/>
          <h1>Signalement enregistré</h1>
          <p>Ce signalement d’essai reste dans ce navigateur. Aucune autorité ne l’a reçu.</p>
          <div class="success">Référence<br><strong class="select-all text-xl">{{saved}}</strong></div>
          <button class="primary" @click="copy"><Copy :size="18"/>Copier la référence</button>
          <small role="status">{{copied}}</small>
          <button class="secondary" @click="go('agent')">Voir la vue agent</button>
        </template>
        <template v-if="screen==='agent'">
          <h1>Vue agent</h1>
          <p>Signalements de démonstration enregistrés dans ce navigateur uniquement.</p>
          <p v-if="!reports.length && !error">Aucun signalement pour le moment.</p>
          <details v-for="r in reports" :key="r.reference">
            <summary><ChevronDown class="float-right"/><b>{{r.reference}}</b><br>{{displayDate(r.date)}} · {{r.location}}</summary>
            <p>Heure approximative · {{r.time}}<br>Numéro du maillot · {{r.number || 'Non renseigné'}}</p>
            <p class="whitespace-pre-wrap">{{r.facts}}</p>
          </details>
        </template>
        <p v-if="error" class="error" role="alert">{{error}}</p>
      </section>
    </main>
  </div>
</template>
