ItemEvents.entityInteracted('kubejs:pet_protection_charm', (event) => {
  const player = event.player
  const entity = event.target

  if (entity.getOwner() == player) {
    // Toggle invulnerability for the entity and cancel the event to prevent any other interactions
    cancel(event)
    entity.setInvulnerable(!entity.isInvulnerable())
  }
})