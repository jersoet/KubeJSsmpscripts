const applyPetProtectionEffects = (entity) => {
  // Duration: 200 ticks (10 seconds), refreshed every 100 ticks (5 seconds)
  // Amplifiers are 0-indexed: 4 = Level V, 199 = Level 200
  entity.potionEffects.add('minecraft:resistance', 200, 4, false, false)
  entity.potionEffects.add('minecraft:regeneration', 200, 4, false, false)
  entity.potionEffects.add('createnuclear:iodine', 200, 199, false, false)
}

const updateCharmGlint = (stack, shouldGlow) => {
  if (!stack || stack.isEmpty() || stack.id !== 'kubejs:pet_protection_charm') return

  const currentlyGlowing = stack.has('minecraft:enchantment_glint_override')
  if (shouldGlow && !currentlyGlowing) {
    stack.set('minecraft:enchantment_glint_override', true)
  } else if (!shouldGlow && currentlyGlowing) {
    stack.remove('minecraft:enchantment_glint_override')
  }
}

// Find the entity the player is directly looking at within 5 blocks
const getLookedAtEntity = (player, maxDistance) => {
  if (typeof player.rayTrace === 'function') {
    const rayHit = player.rayTrace(maxDistance, false)
    if (rayHit && rayHit.entity) return rayHit.entity
  }

  const eyePos = player.getEyePosition(1.0)
  const lookVec = player.getLookAngle()
  const endPos = eyePos.add(lookVec.x * maxDistance, lookVec.y * maxDistance, lookVec.z * maxDistance)

  let closestEntity = null
  let closestDist = maxDistance

  player.level.getEntitiesWithin(player.boundingBox.inflate(maxDistance)).forEach((entity) => {
    if (entity === player || !entity.isLiving()) return
    const box = entity.boundingBox.inflate(0.3)
    const clipHit = box.clip(eyePos, endPos)
    if (clipHit.isPresent()) {
      const dist = eyePos.distanceTo(clipHit.get())
      if (dist < closestDist) {
        closestDist = dist
        closestEntity = entity
      }
    }
  })

  return closestEntity
}

// Toggle enchantment glint on the charm when looking at a protected pet
PlayerEvents.tick((event) => {
  const player = event.player
  if (player.tickCount % 4 !== 0) return

  const mainHand = player.mainHandItem
  const offHand = player.offHandItem
  const holdingCharm =
    mainHand.id === 'kubejs:pet_protection_charm' ||
    offHand.id === 'kubejs:pet_protection_charm'

  let lookingAtProtectedPet = false

  if (holdingCharm) {
    const target = getLookedAtEntity(player, 5.0)
    lookingAtProtectedPet = Boolean(
      target && target.persistentData && target.persistentData.getBoolean('kubejs_pet_protected')
    )
  }

  updateCharmGlint(mainHand, lookingAtProtectedPet)
  updateCharmGlint(offHand, lookingAtProtectedPet)

  if (!lookingAtProtectedPet) {
    for (let i = 0; i < 9; i++) {
      const slotItem = player.inventory.getStackInSlot(i)
      if (slotItem.id === 'kubejs:pet_protection_charm' && slotItem !== mainHand && slotItem !== offHand) {
        updateCharmGlint(slotItem, false)
      }
    }
  }
})

ItemEvents.entityInteracted((event) => {
  if (event.hand != 'MAIN_HAND') return
  if (event.item.id != 'kubejs:pet_protection_charm') return

  const player = event.player
  const entity = event.target

  const owner = entity.getOwner ? entity.getOwner() : null
  if ((!owner || owner.uuid.toString() !== player.uuid.toString()) || entity.isPassive()) return

  const isProtected = !entity.persistentData.getBoolean('kubejs_pet_protected')
  entity.persistentData.putBoolean('kubejs_pet_protected', isProtected)
  entity.setInvulnerable(isProtected)
  entity.setGlowing(true)

  updateCharmGlint(event.item, isProtected)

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

EntityEvents.beforeHurt((event) => {
  if (event.entity.persistentData.getBoolean('kubejs_pet_protected')) {
    event.setDamage(0)
    event.cancel()
  }
})

EntityEvents.afterHurt((event) => {
  if (event.entity.persistentData.getBoolean('kubejs_pet_protected')) {
    event.entity.health = event.entity.maxHealth
  }
})

EntityEvents.spawned((event) => {
  if (event.entity.persistentData.getBoolean('kubejs_pet_protected')) {
    event.entity.setInvulnerable(true)
    applyPetProtectionEffects(event.entity)
  }
})

ServerEvents.tick((event) => {
  if (event.server.tickCount % 100 !== 0) return

  event.server.entities.forEach((entity) => {
    if (entity.isLiving() && entity.persistentData.getBoolean('kubejs_pet_protected')) {
      applyPetProtectionEffects(entity)
    }
  })
})