ItemEvents.entityInteracted('kubejs:pet_protection_charm', (event) => {
  const player = event.player
  const entity = event.target

  if (entity.getOwnerUUID() == player.uuid) {
    event.cancel()

    const protected = !entity.persistentData.getBoolean('kubejs_pet_protected')
    entity.persistentData.putBoolean('kubejs_pet_protected', protected)
    entity.setInvulnerable(protected)
    entity.setGlowing(true)
    event.server.scheduleInTicks(40, () => {
      if (entity.isAlive()) {
        entity.setGlowing(false)
      }
    })
  }
})

EntityEvents.hurt((event) => {
  if (event.entity.persistentData.getBoolean('kubejs_pet_protected')) {
    event.cancel()
  }
})