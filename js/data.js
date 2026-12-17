/* ==========================================================================
   SPROUTS AND LANDS — Official Asset & Lore Data
   ========================================================================== */

window.SPROUTS_DATA = {
  promoFrames: [
    {
      id: 0,
      src: 'assets/promo/frame-1.png',
      title: 'Golden Meadow Caretakers',
      desc: 'Lily waters glowing seedlings while Bob gathers turnips, Bat inspects luminous mushrooms, Honey plants fresh soil, and Twinkle lights the twilight path.'
    },
    {
      id: 1,
      src: 'assets/promo/frame-2.png',
      title: 'Sunlit Brook Discovery',
      desc: 'Beside a sparkling meadow stream, the five companions gather beneath a giant sprout growing atop the grassy knoll.'
    },
    {
      id: 2,
      src: 'assets/promo/frame-3.png',
      title: 'Starlight Oak Gathering',
      desc: 'Under the crescent moon and drifting fireflies, all five friends stand guard over newly planted sprouts around the ancient oak.'
    },
    {
      id: 3,
      src: 'assets/promo/frame-4.png',
      title: 'Winding Windmill Trail',
      desc: 'Packed with tiny backpacks and walking sticks, the crew sets off along a sunny dirt path toward distant hillside windmills.'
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
      description: 'Warm-hearted and endlessly gentle, Lily loves waking up sleepy seedlings with her trusty watering can and humming to wildflowers along the trail.',
      traits: ['Loves Sun Sprouts', 'Gentle Waterer', 'Wildflower Fan'],
      quotes: [
        'A little drop of water helps every tiny sprout shine!',
        'Did you see those glowing buds by the stream?',
        'Let’s check on our garden beds together!'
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
      description: 'Curious and steady on his paws, Bob maps pebble trails beside cool brooks and carries woven baskets of freshly harvested root sprouts.',
      traits: ['Trail Mapper', 'Stream Watcher', 'Nursery Builder'],
      quotes: [
        'I found a sunny spot across the bridge for our Sprout Nursery!',
        'Follow the stepping stones — there are mushrooms ahead.',
        'Pack your backpack, the valley looks peaceful today!'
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
      role: 'Twilight Spore Keeper',
      description: 'Quiet, observant, and secretly cozy, Bat comes alive at dusk to tend glowing forest mushrooms and collect twinkling star spores.',
      traits: ['Night Bloomer', 'Mushroom Friend', 'Cozy Napper'],
      quotes: [
        'The grove glows brightest after the crescent moon rises.',
        'Shh... listen to the fireflies in the tall oak leaves.',
        'Need help gathering Star Spores? I brought my net!'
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
      description: 'Bright as morning sunshine and always eager to dig in, Honey specializes in golden Sun Sprouts and turning bare soil into thriving patches.',
      traits: ['Golden Thumb', 'Early Riser', 'Sun Sprout Pro'],
      quotes: [
        'Grab a trowel! Fresh soil is ready for Sun Sprouts!',
        'Every morning in the terrace hills feels like gold!',
        'Two scoops of care and a whole lot of sunshine!'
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
      description: 'Radiant and full of wonder, Twinkle carries a warm brass lantern through shadowy thickets and nurtures rare prismatic rainbow sprouts.',
      traits: ['Lantern Keeper', 'Rainbow Magic', 'Crew Cheerleader'],
      quotes: [
        'Follow my lantern glow — no trail is ever too dark!',
        'Rainbow sprouts bloom when all five friends work together!',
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
      desc: 'Rolling green hills anchored by an ancient lantern oak, winding pebble paths, and babbling streams dotted with bright wild mushrooms.',
      highlights: ['Ancient Lantern Oak', 'Crystal Brook', 'Wild Mushrooms']
    },
    {
      id: 1,
      name: 'Starlight Mushroom Grove',
      time: 'Twilight • Luminous Canopy',
      src: 'assets/environments/env-2.png',
      desc: 'A tranquil twilight clearing bridged by canopy ropes and warm hanging lanterns, where glowing sprouts and blue toadstools shimmer beneath the crescent moon.',
      highlights: ['Glowing Sprout Beds', 'Canopy Rope Bridges', 'Starry Clearing']
    },
    {
      id: 2,
      name: 'Windmill Terrace Farms',
      time: 'Noon • Harvest Valleys',
      src: 'assets/environments/env-3.png',
      desc: 'Sun-warmed stepped gardens fed by wooden waterwheels and crossed by rustic arched bridges, leading up to cozy hillside windmills.',
      highlights: ['Terraced Crop Beds', 'Creek Waterwheels', 'Hillside Windmills']
    },
    {
      id: 3,
      name: 'Moonlit Willow Lake',
      time: 'Dusk • Peaceful Waters',
      src: 'assets/environments/env-4.png',
      desc: 'A serene mountain lake reflecting twilight clouds, complete with a wooden fishing dock, moored rowboat, waterfall cascade, and lantern-lit willow.',
      highlights: ['Wooden Pier & Boat', 'Cascade Waterfall', 'Weeping Willow']
    }
  ],

  gameplayShots: [
    {
      id: 0,
      src: 'assets/gameplay/gameplay-1.png',
      title: 'Water & Care for Seedlings',
      desc: 'Guide Lily and Bob along sunlit stone paths to water glowing sprouts, complete daily quests, and earn coins and stamina.'
    },
    {
      id: 1,
      src: 'assets/gameplay/gameplay-2.png',
      title: 'Select Rare Seeds to Plant',
      desc: 'Choose between Green Sprouts, Rare Sun Sprouts, and Epic Moon Blooms while Honey tills the fields and Bat naps nearby.'
    },
    {
      id: 2,
      src: 'assets/gameplay/gameplay-3.png',
      title: 'Twilight Gathering Events',
      desc: 'Team up with Twinkle and Bat under the starry oak during community events to harvest luminous sprouts and collect Star Spores.'
    },
    {
      id: 3,
      src: 'assets/gameplay/gameplay-4.png',
      title: 'Unlock & Build Your Land',
      desc: 'Expand your homestead and construct cozy buildings like the Sprout Nursery, Garden Wells, Stone Paths, and Wooden Benches.'
    }
  ],

  toolbeltIcons: [
    { name: 'Watering Can', src: 'assets/icons/watering-can.png', info: 'Waters thirsty seedlings so they glow and grow faster.' },
    { name: 'Hand Trowel', src: 'assets/icons/trowel.png', info: 'Prepares soft meadow soil for planting fresh seeds.' },
    { name: 'Woodsman Axe', src: 'assets/icons/axe.png', info: 'Gathers fallen timber to craft fences and nurseries.' },
    { name: 'Garden Hoe', src: 'assets/icons/hoe.png', info: 'Clears new garden plots across newly unlocked hills.' },
    { name: 'Pruning Shears', src: 'assets/icons/shears.png', info: 'Keeps wild vines and cozy hedges tidy.' },
    { name: 'Green Sprout', src: 'assets/icons/sprout.png', info: 'A cheerful young seedling bursting with meadow magic.' },
    { name: 'Seed Pouch', src: 'assets/icons/seed-bag.png', info: 'Holds everyday Green Sprout seeds for quick planting.' },
    { name: 'Sun Sprout Seed', src: 'assets/icons/sun-seed.png', info: 'Rare golden seed that shimmers in sunlit terraces.' },
    { name: 'Moon Bloom Bulb', src: 'assets/icons/moon-bulb.png', info: 'Epic twilight bulb that awakens beneath starlight.' },
    { name: 'Rainbow Sprout', src: 'assets/icons/rainbow-sprout.png', info: 'Prismatic wonder nurtured by all five companions.' },
    { name: 'Meadow Coin', src: 'assets/icons/coin.png', info: 'Earned from quests and harvests to expand your land.' },
    { name: 'Dew Droplet', src: 'assets/icons/droplet.png', info: 'Pure stream water collected from babbling brooks.' },
    { name: 'Oak Timber', src: 'assets/icons/log.png', info: 'Building material used for bridges, benches, and greenhouses.' },
    { name: 'Star Spores', src: 'assets/icons/spores.png', info: 'Luminous spores gathered during Twilight Gathering events.' },
    { name: 'Explorer Bag', src: 'assets/icons/backpack.png', info: 'Stores tools, seeds, and little treasures found on trails.' },
    { name: 'Valley Map', src: 'assets/icons/map.png', info: 'Guides companions between meadows, lakes, and windmills.' },
    { name: 'Warm Lantern', src: 'assets/icons/lantern.png', info: 'Lights starry mushroom groves and moonlit piers.' },
    { name: 'Quest Star', src: 'assets/icons/star.png', info: 'Marks completed community goals and cozy milestones.' }
  ]
};
