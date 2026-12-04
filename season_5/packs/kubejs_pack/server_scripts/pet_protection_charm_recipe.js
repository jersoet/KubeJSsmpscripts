ServerEvents.recipes(event => {

  const incompleteCharm = 'kubejs:incomplete_pet_protection_charm'

  event.recipes.create.sequenced_assembly(
    ['kubejs:pet_protection_charm'],
    'minecraft:totem_of_undying',
    [
      event.recipes.create.deploying(
        incompleteCharm,
        [incompleteCharm, 'create:golden_sheet']
      ),
      event.recipes.create.filling(
        incompleteCharm,
        [incompleteCharm, Fluid.of('createnuclear:uranium', 1000)]
      ),
      event.recipes.create.deploying(
        incompleteCharm,
        [incompleteCharm, 'minecraft:nether_star']
      ),
      event.recipes.create.deploying(
        incompleteCharm,
        [incompleteCharm, 'alexscaves:immortal_embryo']
      ),
      event.recipes.create.pressing(
        incompleteCharm,
        incompleteCharm
      )
    ]
  )
    .transitionalItem(incompleteCharm)
    .loops(10)
})