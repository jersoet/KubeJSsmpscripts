const applyPetProtectionEffects = (entity) => {
  // Duration: 200 ticks (10 seconds), refreshed every 100 ticks (5 seconds)
  // Amplifiers are 0-indexed: 4 = Level V, 199 = Level 200
  entity.potionEffects.add('minecraft:resistance', 200, 4, false, false)
  entity.potionEffects.add('minecraft:regeneration', 200, 4, false, false)
  entity.potionEffects.add('createnuclear:iodine', 200, 199, false, false)
}

ItemEvents.entityInteracted((event) => {
  if (event.hand != 'MAIN_HAND') return
  if (event.item.id != 'kubejs:pet_protection_charm') return

  const player = event.player
  const entity = event.target

  const owner = entity.getOwner ? entity.getOwner() : null
  if (!owner || owner.uuid.toString() !== player.uuid.toString() || !entity.isPassive()) return

  //event.cancel()

  const isProtected = !entity.persistentData.getBoolean('kubejs_pet_protected')
  entity.persistentData.putBoolean('kubejs_pet_protected', isProtected)
  entity.setInvulnerable(isProtected)
  entity.setGlowing(true)

  if (isProtected) {
    applyPetProtectionEffects(entity)
    player.statusMessage = Text.green('Pet protection enabled!')
  } else {
    entity.removeEffect('minecraft:resistance')
    entity.removeEffect('minecraft:regeneration')
    entity.removeEffect('createnuclear:iodine')
    player.statusMessage = Text.red('Pet protection disabled!')
  }

  event.server.scheduleInTicks(40, () => {
    if (entity.isAlive()) {
      entity.setGlowing(false)
    }
  })
})

// Block incoming damage in KubeJS 1.21.1
EntityEvents.beforeHurt((event) => {
  if (event.entity.persistentData.getBoolean('kubejs_pet_protected')) {
    event.cancel()
  }
})

// Re-apply invulnerability and effects when the pet loads back into the world
EntityEvents.spawned((event) => {
  if (event.entity.persistentData.getBoolean('kubejs_pet_protected')) {
    event.entity.setInvulnerable(true)
    applyPetProtectionEffects(event.entity)
  }
})

// Refresh Resistance V, Regeneration V, and Iodine 200 every 5 seconds
ServerEvents.tick((event) => {
  if (event.server.tickCount % 100 !== 0) return

  event.server.entities.forEach((entity) => {
    if (entity.isLiving() && entity.persistentData.getBoolean('kubejs_pet_protected')) {
      applyPetProtectionEffects(entity)
    }
  })
})