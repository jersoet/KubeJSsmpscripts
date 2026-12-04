serverEvents.recipes(event => {

  const incompleteCharm = 'kubejs:incomplete_pet_protection_charm'

  event.recipes.create.sequenced_assembly(
    ['kubejs:pet_protection_charm'],
    'create:precision_mechanism',
    [
      event.recipes.create.deploying(
        incompleteCharm,
        [incompleteCharm, 'create:gold_sheet']
      ),
      // Uncomment below if you want the Resistance II potion filling step:
      // event.recipes.create.filling(
      //   incompleteCharm,
      //   [incompleteCharm, Fluid.of('create:potion', 250, { Potion: 'apothic_attributes:strong_resistance' })]
      // ),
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
    .loops(1)
})