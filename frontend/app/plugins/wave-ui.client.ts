import 'wave-ui/dist/wave-ui.css'
import WaveUI from 'wave-ui'

export default defineNuxtPlugin(nuxtApp => {
  nuxtApp.vueApp.use(WaveUI, { on: '#__nuxt', theme: 'dark', iconsLigature: 'boxicons' })
})