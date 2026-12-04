const ORIGIN_KEYWORDS = {
  omega_hunters: ['omega_hunters', 'omega hunters'],
  phantom: ['phantom', 'phantoms']
}

function normalizeOriginId(value) {
  if (!value) return ''
  return String(value).toLowerCase().replace(/^.*:/, '').trim()
}

function matchesOrigin(origin) {
  const normalized = normalizeOriginId(origin)
  if (!normalized) return false

  return Object.values(ORIGIN_KEYWORDS).some(keywords =>
    keywords.some(keyword => normalized.includes(keyword))
  )
}

PlayerEvents.tick(event => {
  const player = event.player
  const origin = player.getOrigin?.() ?? player.origin ?? null
  const originId = typeof origin === 'string'
    ? origin
    : origin?.id ?? origin?.resourceLocation ?? origin?.name ?? origin?.type ?? ''

  if (!matchesOrigin(originId)) return

  player.potionEffects.remove('minecraft:regeneration')
  player.setOnFire(false)

  if (typeof player.extinguish === 'function') {
    player.extinguish()
  }
})
