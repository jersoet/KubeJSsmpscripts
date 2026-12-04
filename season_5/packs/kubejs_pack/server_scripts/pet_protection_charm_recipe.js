ServerEvents.recipes(event => {
  const incompleteMechanism = 'kubejs:incomplete_nuclear_mechanism'

  event.recipes.create.sequenced_assembly(
    ['kubejs:nuclear_mechanism'],
    'create:precision_mechanism',
    [
      event.recipes.create.deploying(
        incompleteMechanism,
        [incompleteMechanism, 'create:gold_sheet']
      ),
      event.recipes.create.filling(
        incompleteMechanism,
        [incompleteMechanism, Fluid.of('minecraft:potion{Potion:minecraft:strong_resistance}', 1000)] // HOW DO I MAKE IT RESISTANCE 2
      ),
      event.recipes.create.deploying(
        incompleteMechanism,
        [incompleteMechanism, 'minecraft:nether_star']
      ),
      event.recipes.create.deploying(
        incompleteMechanism,
        [incompleteMechanism, 'alexscaves:immortal_embryo']
      ),
      event.recipes.create.pressing(
        incompleteMechanism,
        incompleteMechanism
      )
    ]
  )
    .transitionalItem(incompleteMechanism)
    .loops(1)

  event.replaceInput(
    { output: 'createnuclear:reactor_core' },
    'create:precision_mechanism',
    'kubejs:nuclear_mechanism'
  )
  event.replaceInput(
    { output: 'createnuclear:reactor_core' },
    'createnuclear:uranium_bucket',
    'minecraft:nether_star'
    )
})