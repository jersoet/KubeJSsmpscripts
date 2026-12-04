ItemEvents.entityInteracted('kubejs:pet_protection_charm', (event) => {
  const player = event.player
  const entity = event.target

  if (entity.owner == player) {
    entity.setInvulnerable(!entity.isInvulnerable())
  }
})