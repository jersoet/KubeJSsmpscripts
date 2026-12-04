ItemEvents.entityInteracted('kubejs:pet_protection_charm', (event) => {
  const player = event.player
  const entity = event.target

  if (entity.getOwner() == player) {
    
    entity.setInvulnerable(!entity.isInvulnerable())
    entity.setGlowing(true)
    event.server.scheduleInTicks(40, () => {
      if (entity.isAlive()) {
        entity.setGlowing(false)
      }
    })
    event.cancel()
  }
})