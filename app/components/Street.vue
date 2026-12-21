<script setup lang="ts">
import {MapPin, Check, FileCheck2, ArrowDown} from 'lucide-vue-next'
withDefaults(defineProps<{step:number, jersey?:string, plate?:string}>(), {
  jersey:'01234567', plate:'BJ 4821 RB'
})
</script>

<template>
  <div class="street" aria-hidden="true">
    <div :key="step" class="scene" :class="{drive:step===0}">
      <div class="town"></div>
      <svg v-if="step<=0" class="rider" viewBox="0 0 700 742">
        <defs>
          <radialGradient id="contact">
            <stop stop-color="#091322" stop-opacity=".78"/>
            <stop offset="1" stop-color="#091322" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="rubber" x2="0" y2="1">
            <stop stop-color="#2b211e"/>
            <stop offset="1" stop-color="#120f10"/>
          </linearGradient>
          <clipPath id="lower"><path d="M0 350L170 350 300 364 370 320H700V700H0Z"/></clipPath>
          <clipPath id="upper"><path d="M0 0H700V324H370L300 368 170 355H0Z"/></clipPath>
          <clipPath id="rear"><path d="M135 580Q152 493 225 506L219 552 166 598 183 646 235 649Q130 750 135 580"/></clipPath>
          <clipPath id="front"><path d="M519 559L539 506 554 544 590 549 578 494Q659 490 627 600T517 600Z"/></clipPath>
        </defs>
        <!-- The original rider layer ends at y=700, above both tire contact points. -->
        <g fill="url(#contact)">
          <ellipse cx="173" cy="722" rx="110" ry="14"/>
          <ellipse cx="563" cy="705" rx="88" ry="10"/>
        </g>
        <g fill="url(#rubber)">
          <path d="M116 694 C150 736 194 736 242 694 Z"/>
          <path d="M525 694 Q562 720 602 694 Z"/>
        </g>
        <path d="M137 698 Q150 713 169 724 M154 698 Q166 711 186 721 M172 698 Q184 709 201 715" fill="none" stroke="#100e0e" stroke-width="3" stroke-dasharray="6 2"/>
        <image href="/zem.webp" width="700" height="700" clip-path="url(#lower)"/>
        <g v-for="(wheel,i) of ['rear','front']" :key="wheel" :clip-path="'url(#'+wheel+')'">
          <g :transform="i?'translate(574 575) scale(.68 1)':'translate(200 594) scale(.68 1)'">
            <g class="spokes" stroke="#dfebef" stroke-width="3" opacity=".8">
              <path v-for="x in 14" :key="x" :transform="'rotate('+x*360/14+')'" d="M-14 22L0 98"/>
            </g>
          </g>
        </g>
        <text transform="matrix(1 .03 -.34 1 100 486)" text-anchor="middle" fill="#152136" font-size="16" font-weight="900">{{ plate.slice(0,-3) }}<tspan x="0" dy="19">{{ plate.slice(-2) }}</tspan></text>
        <g class="body">
          <image href="/zem.webp" width="700" height="700" clip-path="url(#upper)"/>
          <g transform="translate(272 183) rotate(-3) skewX(-5)" fill="#07573e" text-anchor="middle" font-family="Arial,sans-serif" font-weight="1000">
            <text font-size="23" letter-spacing="3">NPC</text>
            <text y="36" font-size="32" textLength="146" lengthAdjust="spacingAndGlyphs" stroke="#07573e">{{ jersey }}</text>
            <path d="M-25 50h21v15h-21z"/><path fill="#ffc900" d="M-4 50h29v7.5h-29z"/><path fill="#d2422c" d="M-4 57.5h29V65h-29z"/>
          </g>
        </g>
      </svg>
      <div v-else class="veil"></div>
    </div>
    <div v-if="step===0" class="city"><MapPin :size="16"/>Cotonou, Bénin</div>
    <div v-if="step===1" class="example">
      Numéro du maillot
      <div class="mockInput"><strong>01234567</strong></div>
      <div class="appear">
        <p class="flex items-center gap-2"><Check :size="20"/> Joël Agossou</p>
        <small>Immatriculation</small>
        <b>BJ 4821 RB</b>
        <ArrowDown class="mx-auto my-2"/>
        <div class="plate">BJ 4821<br>RB</div>
      </div>
    </div>
    <div v-if="step===2" class="example">
      <FileCheck2 class="mb-3"/> Signaler un incident
      <div class="mockInput">Maillot non visible</div>
      <div class="mockInput">12 juin · 18 h 30</div>
      <div class="mockInput">Marché Dantokpa</div>
      <div class="appear">
        <small>Référence du signalement</small>
        <b>MZ-AC052EE581D2</b>
      </div>
    </div>
  </div>
</template>

<style scoped>
.street {position:relative;overflow:hidden;background:#89dbeb;isolation:isolate}
.scene,.town,.veil {position:absolute;inset:0}
.town {background:url(/rue.webp) center/100% 100%}
.drive {animation:zoom 11s ease-in-out infinite;transform-origin:42% 29%}
.drive .town {animation:ride 42s linear infinite}
.rider {position:absolute;width:83%;left:8%;bottom:7%;filter:drop-shadow(0 4px 2px #0b152a38)}
.drive .spokes{animation:spin 1s linear infinite}
.drive .body{transform-origin:275px 367px;animation:sway 1.2s ease-in-out infinite alternate}
@keyframes sway{to{transform:rotate(1deg) translateY(2px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes zoom{0%,29%,70%,100%{transform:scale(1)}43%,56%{transform:scale(2.5)}}
.drive .town:after{content:"";position:absolute;inset:0;transform:translateX(100%) scaleX(-1);background:inherit}
.drive .town:before{content:"";position:absolute;inset:0;transform:translateX(200%);background:inherit}
@keyframes ride{to{transform:translateX(-200%)}}
.city{position:absolute;left:5%;top:5%;display:flex;align-items:center;gap:6px;font-weight:700;background:#fffef7f5;border-radius:30px;padding:8px 14px;font-size:13px}
.veil{background:#10223640;backdrop-filter:blur(4px)}
.example{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:white;padding:26px;border-radius:22px;width:min(78%,320px);font-weight:700;box-shadow:0 15px 45px #18283f40}
.mockInput{margin:8px 0;padding:10px 14px;border:1px solid #d4d7db;border-radius:10px;font-weight:500}
.mockInput strong{display:block;animation:slide .9s both;letter-spacing:3px;font-size:22px}
.appear{animation:show .55s .95s both;margin-top:16px;border-radius:12px;padding:14px;background:#edf8f3;color:#105540}
.appear b,.appear small{display:block}
.appear small{margin-top:6px;font-weight:500}
.plate{margin:auto;background:white;border:2px solid;border-radius:5px;width:fit-content;padding:3px 10px;letter-spacing:2px;color:#132237;text-align:center;line-height:1.15;box-shadow:0 3px 0 #132237}
@keyframes slide{from{transform:translate(-30px,-80px) scale(1.3);opacity:0}}
@keyframes show{from{opacity:0;transform:translateY(15px)}}
@media(max-width:760px){
  .rider{height:90%;width:100%;left:0;bottom:6%}
  .example{scale:.78;transform-origin:top left;width:310px}
  .city{font-size:10px;gap:3px;padding:5px 8px;left:3%;top:3%}
}
@media(max-width:760px) and (max-height:760px){.example{scale:.7}}
</style>
