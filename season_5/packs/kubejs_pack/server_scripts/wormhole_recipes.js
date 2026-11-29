ServerEvents.recipes(event => {
  event.shaped(
    'wormhole:creative_energy_cell',
    [
      'INI',
      'RAR',
      'IRI'
    ],
    {
      I: '#c:ingots/iron',
      R: 'minecraft:redstone_block',
      A: 'wormhole:advanced_energy_cell',
      N: 'minecraft:nether_star'
    }
  )
})
