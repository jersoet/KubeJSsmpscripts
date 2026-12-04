StartupEvents.registry('item', event => {
    event.create('echo_mechanism')
        .displayName('Echo Mechanism')
        .texture('kubejs:item/echo_mechanism')
        .maxStackSize(64)

    event.create('incomplete_echo_mechanism')
        .displayName('Incomplete Echo Mechanism')
        .texture('kubejs:item/incomplete_echo_mechanism')
        .maxStackSize(64)

    event.create('nuclear_mechanism')
        .displayName('Nuclear Mechanism')
        .texture('kubejs:item/nuclear_mechanism')
        .maxStackSize(64)

    event.create('incomplete_nuclear_mechanism')
        .displayName('Incomplete Nuclear Mechanism')
        .texture('kubejs:item/incomplete_nuclear_mechanism')
        .maxStackSize(64)

    event.create('pet_protection_charm')
        .displayName('Pet Protection Charm')
        .texture('kubejs:item/pet_protection_charm')
        .maxStackSize(16)

    event.create('incomplete_pet_protection_charm')
        .displayName('Incomplete Pet Protection Charm')
        .texture('kubejs:item/pet_protection_charm')
        .maxStackSize(1)
})

StartupEvents.registry('potion', event => {
    event.create('resistance_2')
        .effect('minecraft:resistance', 1800, 1)
})