/* ==========================================================================
   SPROUTS AND LANDS — Official Asset & Lore Data (Concise Edition)
   ========================================================================== */

window.SPROUTS_DATA = {
  promoFrames: [
    {
      id: 0,
      src: 'assets/promo/frame-1.png',
      title: 'Golden Meadow',
      desc: 'Lily waters seedlings while Bob, Bat, Honey, and Twinkle tend the valley.'
    },
    {
      id: 1,
      src: 'assets/promo/frame-2.png',
      title: 'Morning Brook',
      desc: 'The crew gathers beside a sparkling stream beneath a giant hillside sprout.'
    },
    {
      id: 2,
      src: 'assets/promo/frame-3.png',
      title: 'Starlight Oak',
      desc: 'All five friends watch over glowing seedlings under the crescent moon.'
    },
    {
      id: 3,
      src: 'assets/promo/frame-4.png',
      title: 'Windmill Trail',
      desc: 'Equipped with tiny backpacks, the companions hike toward distant windmills.'
    }
  ],

  characters: [
    {
      id: 'lily',
      name: 'Lily',
      colorLabel: 'Pink',
      badgeBg: '#F3D8C5',
      badgeBorder: '#BD757E',
      role: 'Meadow Gardener',
      description: 'Gentle and warm-hearted, Lily wakes sleepy seedlings with her watering can and loves wildflowers.',
      traits: ['Sun Sprout Care', 'Gentle Waterer', 'Wildflower Fan'],
      quotes: [
        'One drop of water helps every tiny sprout shine!',
        'Look at those glowing buds by the stream!',
        'Let’s tend the garden beds together!'
      ],
      poses: {
        front: 'assets/characters/lily-front.png',
        side: 'assets/characters/lily-side.png',
        walk: 'assets/characters/lily-walk.png'
      }
    },
    {
      id: 'bob',
      name: 'Bob',
      colorLabel: 'Light Blue',
      badgeBg: '#CBE0DE',
      badgeBorder: '#658CA1',
      role: 'Stream Explorer',
      description: 'Curious and steady, Bob maps creek trails and hauls woven baskets of fresh meadow sprouts.',
      traits: ['Trail Mapper', 'Stream Watcher', 'Nursery Builder'],
      quotes: [
        'Found a sunny clearing for our Sprout Nursery!',
        'Follow the stepping stones — mushrooms ahead!',
        'Pack your bag, the valley is peaceful today.'
      ],
      poses: {
        front: 'assets/characters/bob-front.png',
        side: 'assets/characters/bob-side.png',
        walk: 'assets/characters/bob-walk.png'
      }
    },
    {
      id: 'bat',
      name: 'Bat',
      colorLabel: 'Black',
      badgeBg: '#DCE0D2',
      badgeBorder: '#474A4B',
      role: 'Twilight Keeper',
      description: 'Quiet and cozy, Bat thrives at dusk — tending glowing forest mushrooms and catching star spores.',
      traits: ['Night Bloomer', 'Mushroom Pal', 'Cozy Napper'],
      quotes: [
        'The grove glows brightest under the crescent moon.',
        'Listen to the fireflies in the oak leaves.',
        'Ready to gather Star Spores?'
      ],
      poses: {
        front: 'assets/characters/bat-front.png',
        side: 'assets/characters/bat-side.png',
        walk: 'assets/characters/bat-walk.png'
      }
    },
    {
      id: 'honey',
      name: 'Honey',
      colorLabel: 'Yellow',
      badgeBg: '#F7EBAA',
      badgeBorder: '#D79E61',
      role: 'Sunlit Harvester',
      description: 'Bright as morning sun, Honey digs fresh plots and specializes in rare golden Sun Sprouts.',
      traits: ['Golden Thumb', 'Early Riser', 'Sun Sprout Pro'],
      quotes: [
        'Grab a trowel! Fresh soil is ready for Sun Sprouts!',
        'Every morning on the terrace feels like gold!',
        'Two scoops of care and plenty of sunshine!'
      ],
      poses: {
        front: 'assets/characters/honey-front.png',
        side: 'assets/characters/honey-side.png',
        walk: 'assets/characters/honey-walk.png'
      }
    },
    {
      id: 'twinkle',
      name: 'Twinkle',
      colorLabel: 'Rainbow',
      badgeBg: '#EBD6E0',
      badgeBorder: '#504086',
      role: 'Lantern Guide',
      description: 'Radiant and wonder-filled, Twinkle lights shadowy paths and nurtures prismatic rainbow sprouts.',
      traits: ['Lantern Keeper', 'Rainbow Magic', 'Crew Guide'],
      quotes: [
        'Follow my lantern glow — no trail is ever dark!',
        'Rainbow sprouts bloom when all five friends team up!',
        'Welcome to Sprouts and Lands, traveler!'
      ],
      poses: {
        front: 'assets/characters/twinkle-front.png',
        side: 'assets/characters/twinkle-side.png',
        walk: 'assets/characters/twinkle-walk.png'
      }
    }
  ],

  environments: [
    {
      id: 0,
      name: 'Whispering Meadows',
      time: 'Morning • Sunlit Hills',
      src: 'assets/environments/env-1.png',
      desc: 'Rolling hills with an ancient lantern oak, pebble trails, and streams lined with wild mushrooms.',
      highlights: ['Lantern Oak', 'Crystal Brook', 'Mushrooms']
    },
    {
      id: 1,
      name: 'Starlight Mushroom Grove',
      time: 'Twilight • Luminous Canopy',
      src: 'assets/environments/env-2.png',
      desc: 'A quiet twilight clearing with canopy rope bridges, warm lanterns, and glowing toadstools.',
      highlights: ['Glowing Beds', 'Rope Bridges', 'Starry Sky']
    },
    {
      id: 2,
      name: 'Windmill Terrace Farms',
      time: 'Noon • Harvest Valleys',
      src: 'assets/environments/env-3.png',
      desc: 'Sunlit stepped gardens fed by creek waterwheels leading up to cozy hillside windmills.',
      highlights: ['Terrace Crops', 'Waterwheels', 'Windmills']
    },
    {
      id: 3,
      name: 'Moonlit Willow Lake',
      time: 'Dusk • Peaceful Waters',
      src: 'assets/environments/env-4.png',
      desc: 'A calm mountain lake with a wooden pier, rowboat, waterfall cascade, and weeping willow.',
      highlights: ['Wooden Pier', 'Waterfall', 'Willow Tree']
    }
  ],

  gameplayShots: [
    {
      id: 0,
      src: 'assets/gameplay/gameplay-1.png',
      title: 'Water & Care for Seedlings',
      desc: 'Guide Lily & Bob along sunlit paths to water sprouts and complete quests.'
    },
    {
      id: 1,
      src: 'assets/gameplay/gameplay-2.png',
      title: 'Select Rare Seeds',
      desc: 'Plant Green Sprouts, Sun Sprouts, and Epic Moon Blooms with Honey.'
    },
    {
      id: 2,
      src: 'assets/gameplay/gameplay-3.png',
      title: 'Twilight Gathering',
      desc: 'Team up with Twinkle & Bat under the starry oak to collect Star Spores.'
    },
    {
      id: 3,
      src: 'assets/gameplay/gameplay-4.png',
      title: 'Build Your Land',
      desc: 'Unlock plots and build Sprout Nurseries, wells, stone paths, and benches.'
    }
  ],

  toolbeltIcons: [
    { name: 'Watering Can', src: 'assets/icons/watering-can.png', info: 'Waters seedlings so they glow and grow faster.' },
    { name: 'Hand Trowel', src: 'assets/icons/trowel.png', info: 'Preps soft meadow soil for fresh seeds.' },
    { name: 'Woodsman Axe', src: 'assets/icons/axe.png', info: 'Collects timber for fences and nurseries.' },
    { name: 'Garden Hoe', src: 'assets/icons/hoe.png', info: 'Clears fresh garden plots on new hills.' },
    { name: 'Pruning Shears', src: 'assets/icons/shears.png', info: 'Trims vines and cozy garden hedges.' },
    { name: 'Green Sprout', src: 'assets/icons/sprout.png', info: 'Young seedling bursting with meadow magic.' },
    { name: 'Seed Pouch', src: 'assets/icons/seed-bag.png', info: 'Stores everyday Green Sprout seeds.' },
    { name: 'Sun Sprout Seed', src: 'assets/icons/sun-seed.png', info: 'Rare golden seed for sunlit terraces.' },
    { name: 'Moon Bloom Bulb', src: 'assets/icons/moon-bulb.png', info: 'Epic twilight bulb that blooms by starlight.' },
    { name: 'Rainbow Sprout', src: 'assets/icons/rainbow-sprout.png', info: 'Prismatic sprout grown by all five friends.' },
    { name: 'Meadow Coin', src: 'assets/icons/coin.png', info: 'Earned from quests to expand your land.' },
    { name: 'Dew Droplet', src: 'assets/icons/droplet.png', info: 'Pure water gathered from forest brooks.' },
    { name: 'Oak Timber', src: 'assets/icons/log.png', info: 'Material for bridges, benches, and greenhouses.' },
    { name: 'Star Spores', src: 'assets/icons/spores.png', info: 'Luminous spores collected during twilight events.' },
    { name: 'Explorer Bag', src: 'assets/icons/backpack.png', info: 'Carries tools, seeds, and trail treasures.' },
    { name: 'Valley Map', src: 'assets/icons/map.png', info: 'Navigates between meadows, lakes, and windmills.' },
    { name: 'Warm Lantern', src: 'assets/icons/lantern.png', info: 'Lights mushroom groves and moonlit piers.' },
    { name: 'Quest Star', src: 'assets/icons/star.png', info: 'Marks completed community goals.' }
  ]
};
