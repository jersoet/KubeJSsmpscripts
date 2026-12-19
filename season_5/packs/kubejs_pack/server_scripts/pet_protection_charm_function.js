const applyPetProtectionEffects = (entity) => {
  // Duration: 200 ticks (10 seconds), refreshed every 100 ticks (5 seconds)
  // Amplifiers are 0-indexed: 4 = Level V, 199 = Level 200
  entity.potionEffects.add('minecraft:resistance', 200, 4, false, false)
  entity.potionEffects.add('minecraft:regeneration', 200, 4, false, false)
  entity.potionEffects.add('createnuclear:iodine', 200, 199, false, false)
}

const canProtectEntity = (player, entity) => {
  if (!entity || !entity.isLiving()) return false

  // Creative mode works on any living entity
  if (player.creative) return true

  // Owned pets always qualify
  const owner = entity.getOwner ? entity.getOwner() : null
  if (owner && owner.uuid.toString() === player.uuid.toString()) return true

  // Allow passive / non-monster living mobs (including modded passive animals)
  const isMonster =
    (typeof entity.isMonster === 'function' && entity.isMonster()) ||
    entity.type.includes('monster')
  return !isMonster
}

const spawnToggleParticles = (entity, isProtected) => {
  const particleId = isProtected ? 'minecraft:happy_villager' : 'minecraft:flame'
  const yCenter = entity.y + entity.bbHeight * 0.6

  if (typeof entity.level.spawnParticles === 'function') {
    entity.level.spawnParticles(
      particleId,
      false,
      entity.x,
      yCenter,
      entity.z,
      14,
      0.35,
      0.35,
      0.35,
      0.02
    )
  } else {
    entity.level.runCommandSilent(
      `particle ${particleId} ${entity.x} ${yCenter} ${entity.z} 0.35 0.35 0.35 0.02 14 normal`
    )
  }
}

ItemEvents.entityInteracted((event) => {
  if (event.hand != 'MAIN_HAND') return
  if (event.item.id != 'kubejs:pet_protection_charm') return

  const player = event.player
  const entity = event.target

  if (!canProtectEntity(player, entity)) return

  const isProtected = !entity.persistentData.getBoolean('kubejs_pet_protected')
  entity.persistentData.putBoolean('kubejs_pet_protected', isProtected)
  entity.setInvulnerable(isProtected)
  entity.setGlowing(true)
  spawnToggleParticles(entity, isProtected)

  if (isProtected) {
    entity.health = entity.maxHealth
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

// Block incoming damage in KubeJS 1.21.1 (including Creative-mode hits)
EntityEvents.beforeHurt((event) => {
  if (event.entity.persistentData.getBoolean('kubejs_pet_protected')) {
    event.setDamage(0)
    event.cancel()
  }
})

// Backup safety net: immediately restore full HP if any mod bypasses beforeHurt
EntityEvents.afterHurt((event) => {
  if (event.entity.persistentData.getBoolean('kubejs_pet_protected')) {
    event.entity.health = event.entity.maxHealth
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