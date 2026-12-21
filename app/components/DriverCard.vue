<script setup lang="ts">
import { MapPin, Motorbike, Palette } from 'lucide-vue-next'
import type { Driver } from '../services/demo'

defineProps<{ driver: Driver }>()
</script>

<template>
  <article class="driver-card">
    <div class="identity">
      <span aria-hidden="true">{{ driver.name.split(' ').map(word => word[0]).join('') }}</span>
      <div>
        <h2>{{ driver.name }}</h2>
        <small>Inscrit depuis {{ driver.since }}</small>
      </div>
    </div>
    <div class="registration">
      <strong>{{ driver.plate }}</strong>
      <small>Comparez avec la plaque de la moto.</small>
    </div>
    <dl>
      <div><dt><Motorbike/>Moto</dt><dd>{{ driver.model }}</dd></div>
      <div><dt><Palette/>Couleur</dt><dd>{{ driver.color }}</dd></div>
      <div><dt><MapPin/>Secteur habituel</dt><dd>{{ driver.area }}</dd></div>
    </dl>
  </article>
</template>

<style scoped>
.driver-card{margin-top:16px;border:1px solid #dbe2e6;border-radius:18px;overflow:hidden}
.identity{display:flex;align-items:center;gap:13px;padding:15px 18px}
.identity span{display:grid;place-items:center;background:#ffedaa;width:48px;height:48px;border-radius:50%;font-weight:800;font-size:18px}
h2{font:800 23px/1.2 'Manrope Variable',sans-serif;letter-spacing:-.04em}
small{margin-top:3px}
.registration{text-align:center;padding:14px 4px;background:#f3f6f9}
.registration strong{display:inline-block;background:white;border:2px solid #162439;border-radius:7px;padding:3px 14px;font-size:clamp(22px,6vw,28px);font-weight:850;letter-spacing:.07em;box-shadow:0 2px 0 #162439}
.registration small{margin-top:9px;font-size:13px}
dl{padding:5px 16px;font-size:15px}
dl div,dt{display:flex;align-items:center;gap:8px}
dl div{justify-content:space-between;padding:10px 0}
dl div+div{border-top:1px solid #edf0f3}
dt{color:#556174}
dt svg{width:17px;height:17px;flex:none}
dd{font-weight:700;text-align:right}
@media(max-width:375px){dl{font-size:13px;padding:4px 10px}.registration small{font-size:12px}}
</style>
