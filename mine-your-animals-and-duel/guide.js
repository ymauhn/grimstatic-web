// Reference data for the interactive album · game configuration 9908025d
window.AnimalGuide = {
  "game": {
    "name": "Mine Your Animals and Duel",
    "studio": "grim static",
    "platforms": [
      "PC",
      "mobile",
      "controller"
    ],
    "players_per_server": 8
  },
  "counts": {
    "zones": 14,
    "portal": 1,
    "elements": 8,
    "animals": 31,
    "stages": 4,
    "rarities": 7,
    "mutations": 18,
    "duelists": 6,
    "pickaxes": 10,
    "trails": 14,
    "auras": 3,
    "card_backs": 4
  },
  "elements": [
    {
      "name": "Earth",
      "color": "#96693C",
      "strong_against": [
        "Fire",
        "Electric"
      ]
    },
    {
      "name": "Water",
      "color": "#3282FF",
      "strong_against": [
        "Fire",
        "Earth"
      ]
    },
    {
      "name": "Fire",
      "color": "#FF5A28",
      "strong_against": [
        "Ice",
        "Metal"
      ]
    },
    {
      "name": "Air",
      "color": "#AAF5D7",
      "strong_against": [
        "Earth",
        "Electric"
      ]
    },
    {
      "name": "Ice",
      "color": "#96E6FF",
      "strong_against": [
        "Water",
        "Air"
      ]
    },
    {
      "name": "Electric",
      "color": "#FFDC28",
      "strong_against": [
        "Water",
        "Metal"
      ]
    },
    {
      "name": "Metal",
      "color": "#96A0AF",
      "strong_against": [
        "Ice",
        "Air"
      ]
    },
    {
      "name": "Magic",
      "color": "#AA50FF",
      "strong_against": []
    }
  ],
  "zones": [
    {
      "order": 1,
      "name": "Mossrock Hollow",
      "element": "Earth",
      "strength_needed": 10,
      "hasArt": true
    },
    {
      "order": 2,
      "name": "Tidepool Bend",
      "element": "Water",
      "strength_needed": 150,
      "hasArt": true
    },
    {
      "order": 3,
      "name": "Cinder Flats",
      "element": "Fire",
      "strength_needed": 1000,
      "hasArt": true
    },
    {
      "order": 4,
      "name": "Whisper Cliffs",
      "element": "Air",
      "strength_needed": 7000,
      "hasArt": true
    },
    {
      "order": 5,
      "name": "Glimmer Glacier",
      "element": "Ice",
      "strength_needed": 40000,
      "hasArt": true
    },
    {
      "order": 6,
      "name": "Static Fields",
      "element": "Electric",
      "strength_needed": 200000,
      "hasArt": false
    },
    {
      "order": 7,
      "name": "Rustgear Yard",
      "element": "Metal",
      "strength_needed": 1000000,
      "hasArt": true
    },
    {
      "order": 8,
      "name": "Deeproot Cavern",
      "element": "Earth",
      "strength_needed": 4000000,
      "hasArt": false
    },
    {
      "order": 9,
      "name": "Sunken Abyss",
      "element": "Water",
      "strength_needed": 20000000,
      "hasArt": false
    },
    {
      "order": 10,
      "name": "Magma Heart",
      "element": "Fire",
      "strength_needed": 80000000,
      "hasArt": false
    },
    {
      "order": 11,
      "name": "Skybreak Summit",
      "element": "Air",
      "strength_needed": 300000000,
      "hasArt": false
    },
    {
      "order": 12,
      "name": "Everfrost Vault",
      "element": "Ice",
      "strength_needed": 1200000000,
      "hasArt": false
    },
    {
      "order": 13,
      "name": "Thunder Core",
      "element": "Electric",
      "strength_needed": 5000000000,
      "hasArt": true
    },
    {
      "order": 14,
      "name": "Titan Foundry",
      "element": "Metal",
      "strength_needed": 20000000000,
      "hasArt": false
    },
    {
      "order": 15,
      "name": "The Arcane Gate",
      "element": "Magic",
      "strength_needed": 80000000000,
      "hasArt": true
    }
  ],
  "animals": [
    {
      "name": "Mossmane",
      "element": "Earth",
      "role": "Strong",
      "hp": 65,
      "attack": 27,
      "defense": 22,
      "moves": [
        "Root Swipe",
        "Stone Pounce",
        "Vine Drain",
        "Forest Roar"
      ]
    },
    {
      "name": "Terratoad",
      "element": "Earth",
      "role": "Swift",
      "hp": 59,
      "attack": 31,
      "defense": 12,
      "moves": [
        "Mud Kick",
        "Spring Leap",
        "Sneeze Dust",
        "Mushroom Quake"
      ]
    },
    {
      "name": "Bramblebear",
      "element": "Earth",
      "role": "Support",
      "hp": 76,
      "attack": 23,
      "defense": 20,
      "moves": [
        "Bramble Paw",
        "Berry Hedge",
        "Forest Cheer",
        "Woodland Rumble"
      ]
    },
    {
      "name": "Quartzhorn",
      "element": "Earth",
      "role": "Guard",
      "hp": 73,
      "attack": 22,
      "defense": 38,
      "moves": [
        "Boulder Bump",
        "Granite Hide",
        "Gemstone Shove",
        "Landslide"
      ]
    },
    {
      "name": "Coralback",
      "element": "Water",
      "role": "Guard",
      "hp": 69,
      "attack": 24,
      "defense": 30,
      "moves": [
        "Tide Bump",
        "Coral Shell",
        "Cold Current",
        "Great Wave"
      ]
    },
    {
      "name": "Pearlotter",
      "element": "Water",
      "role": "Strong",
      "hp": 54,
      "attack": 33,
      "defense": 14,
      "moves": [
        "River Slap",
        "Shell Knock",
        "River Snack",
        "Pearl Splash"
      ]
    },
    {
      "name": "Wavemare",
      "element": "Water",
      "role": "Swift",
      "hp": 62,
      "attack": 31,
      "defense": 10,
      "moves": [
        "Foam Kick",
        "Riptide Run",
        "Breaker Hooves",
        "Stampede Surf"
      ]
    },
    {
      "name": "Lumijelly",
      "element": "Water",
      "role": "Support",
      "hp": 83,
      "attack": 23,
      "defense": 8,
      "moves": [
        "Glow Sting",
        "Pulse Drift",
        "Glass Bell",
        "Lantern Tide"
      ]
    },
    {
      "name": "Kindlepaw",
      "element": "Fire",
      "role": "Strong",
      "hp": 61,
      "attack": 30,
      "defense": 15,
      "moves": [
        "Ember Bite",
        "Cinder Claw",
        "Ember Swirl",
        "Ninefold Blaze"
      ]
    },
    {
      "name": "Lavanewt",
      "element": "Fire",
      "role": "Swift",
      "hp": 61,
      "attack": 30,
      "defense": 14,
      "moves": [
        "Lava Lick",
        "Hot Dash",
        "Magma Trail",
        "Lava Shower"
      ]
    },
    {
      "name": "Scorchbull",
      "element": "Fire",
      "role": "Guard",
      "hp": 65,
      "attack": 26,
      "defense": 28,
      "moves": [
        "Stubby Horns",
        "Smoke Hide",
        "Lava Stomp",
        "Volcano Charge"
      ]
    },
    {
      "name": "Pyrewing",
      "element": "Fire",
      "role": "Support",
      "hp": 72,
      "attack": 26,
      "defense": 10,
      "moves": [
        "Flame Peck",
        "Warm Wings",
        "Ember Sip",
        "Sunrise Flare"
      ]
    },
    {
      "name": "Breezebill",
      "element": "Air",
      "role": "Swift",
      "hp": 62,
      "attack": 29,
      "defense": 12,
      "moves": [
        "Wing Snap",
        "Tailwind",
        "Dizzy Gust",
        "Sky Spiral"
      ]
    },
    {
      "name": "Nimbuff",
      "element": "Air",
      "role": "Guard",
      "hp": 75,
      "attack": 21,
      "defense": 34,
      "moves": [
        "Puff Bump",
        "Wool Wall",
        "Hail Puff",
        "Cloud Tumble"
      ]
    },
    {
      "name": "Skymanta",
      "element": "Air",
      "role": "Support",
      "hp": 77,
      "attack": 24,
      "defense": 16,
      "moves": [
        "Fin Slice",
        "Updraft",
        "Wide Wings",
        "Jetstream"
      ]
    },
    {
      "name": "Galewyrm",
      "element": "Air",
      "role": "Strong",
      "hp": 52,
      "attack": 34,
      "defense": 12,
      "moves": [
        "Coil Lash",
        "Whisker Whip",
        "Breath Thief",
        "Cyclone Dance"
      ]
    },
    {
      "name": "Glazewing",
      "element": "Ice",
      "role": "Swift",
      "hp": 63,
      "attack": 29,
      "defense": 15,
      "moves": [
        "Cold Nibble",
        "Glide Trick",
        "Deep Freeze",
        "Crystal Storm"
      ]
    },
    {
      "name": "Snowlynx",
      "element": "Ice",
      "role": "Strong",
      "hp": 53,
      "attack": 34,
      "defense": 12,
      "moves": [
        "Icicle Swipe",
        "Frosty Shove",
        "Winter Bite",
        "Whiteout Pounce"
      ]
    },
    {
      "name": "Icequill",
      "element": "Ice",
      "role": "Support",
      "hp": 74,
      "attack": 25,
      "defense": 18,
      "moves": [
        "Shard Peck",
        "Glitter Gale",
        "Icy Feathers",
        "Prism Burst"
      ]
    },
    {
      "name": "Snowtrunk",
      "element": "Ice",
      "role": "Guard",
      "hp": 79,
      "attack": 22,
      "defense": 26,
      "moves": [
        "Tusk Nudge",
        "Glacier Wall",
        "Tusk Crash",
        "Avalanche"
      ]
    },
    {
      "name": "Boltbun",
      "element": "Electric",
      "role": "Swift",
      "hp": 63,
      "attack": 32,
      "defense": 10,
      "moves": [
        "Spark Kick",
        "Quick Charge",
        "Static Pop",
        "Thunder Hop"
      ]
    },
    {
      "name": "Joltfin",
      "element": "Electric",
      "role": "Guard",
      "hp": 71,
      "attack": 24,
      "defense": 24,
      "moves": [
        "Tail Zap",
        "Current Coil",
        "Battery Drain",
        "Live Wire"
      ]
    },
    {
      "name": "Zapbeak",
      "element": "Electric",
      "role": "Support",
      "hp": 72,
      "attack": 27,
      "defense": 12,
      "moves": [
        "Sky Scratch",
        "Storm Cheer",
        "Talon Dive",
        "Crackle Wings"
      ]
    },
    {
      "name": "Zaptiger",
      "element": "Electric",
      "role": "Strong",
      "hp": 53,
      "attack": 35,
      "defense": 10,
      "moves": [
        "Bolt Claw",
        "Lightning Pounce",
        "Static Growl",
        "Megavolt Roar"
      ]
    },
    {
      "name": "Ironbleat",
      "element": "Metal",
      "role": "Guard",
      "hp": 66,
      "attack": 25,
      "defense": 30,
      "moves": [
        "Horn Tap",
        "Steel Coat",
        "Molten Horn",
        "Anvil Quake"
      ]
    },
    {
      "name": "Tinhound",
      "element": "Metal",
      "role": "Swift",
      "hp": 63,
      "attack": 28,
      "defense": 18,
      "moves": [
        "Chrome Bite",
        "Pack Howl",
        "Steel Bark",
        "Chain Rush"
      ]
    },
    {
      "name": "Rivetail",
      "element": "Metal",
      "role": "Support",
      "hp": 77,
      "attack": 21,
      "defense": 34,
      "moves": [
        "Plate Slap",
        "Shared Armor",
        "Tune-Up",
        "Rivet Roll"
      ]
    },
    {
      "name": "Gearbeetle",
      "element": "Metal",
      "role": "Strong",
      "hp": 54,
      "attack": 31,
      "defense": 24,
      "moves": [
        "Cog Scrape",
        "Pincer Crush",
        "Scrap Snack",
        "Clockwork Crash"
      ]
    },
    {
      "name": "Starhart",
      "element": "Magic",
      "role": "Strong",
      "hp": 64,
      "attack": 28,
      "defense": 18,
      "moves": [
        "Star Poke",
        "Antler Bash",
        "Glimmer Wish",
        "Falling Sky"
      ]
    },
    {
      "name": "Astramoth",
      "element": "Magic",
      "role": "Support",
      "hp": 75,
      "attack": 24,
      "defense": 14,
      "moves": [
        "Moth Flutter",
        "Moon Veil",
        "Gentle Dust",
        "Moon Waltz"
      ]
    },
    {
      "name": "Nebulotl",
      "element": "Magic",
      "role": "Guard",
      "hp": 74,
      "attack": 24,
      "defense": 28,
      "moves": [
        "Frill Flick",
        "Starlit Splash",
        "Cosmic Hug",
        "Nebula Stomp"
      ]
    }
  ],
  "rarities": [
    {
      "name": "Common",
      "color": "#C8C8C8"
    },
    {
      "name": "Rare",
      "color": "#5096FF"
    },
    {
      "name": "Epic",
      "color": "#B95AFF"
    },
    {
      "name": "Legendary",
      "color": "#FFBE28"
    },
    {
      "name": "Mythic",
      "color": "#FF466E"
    },
    {
      "name": "Divine",
      "color": "#FFF5AA"
    },
    {
      "name": "Absurd",
      "color": "#28FFC8"
    }
  ],
  "rarity_odds_by_egg_level": [
    {
      "egg_level": 1,
      "chances": {
        "Common": 0.7292679686,
        "Rare": 0.2430893229,
        "Epic": 0.02493223824,
        "Legendary": 0.002499472506,
        "Mythic": 0.0001999978,
        "Divine": 0.00000999999,
        "Absurd": 0.000001
      }
    },
    {
      "egg_level": 2,
      "chances": {
        "Common": 0.6119761704,
        "Rare": 0.3479864498,
        "Epic": 0.03610754343,
        "Legendary": 0.003623890948,
        "Mythic": 0.0002899953745,
        "Divine": 0.00001449997898,
        "Absurd": 0.00000145
      }
    },
    {
      "egg_level": 3,
      "chances": {
        "Common": 0.4468799597,
        "Rare": 0.4951594811,
        "Epic": 0.05226302327,
        "Legendary": 0.005253918234,
        "Mythic": 0.0004204902749,
        "Divine": 0.00002102495579,
        "Absurd": 0.0000021025
      }
    },
    {
      "egg_level": 5,
      "chances": {
        "Common": 0.1318255411,
        "Rare": 0.7470113997,
        "Epic": 0.1091894173,
        "Legendary": 0.01104095829,
        "Mythic": 0.0008840582602,
        "Divine": 0.00004420486709,
        "Absurd": 0.00000442050625
      }
    },
    {
      "egg_level": 7,
      "chances": {
        "Common": 0.112251054,
        "Rare": 0.6360893062,
        "Epic": 0.2265090478,
        "Legendary": 0.02318972467,
        "Mythic": 0.001858632842,
        "Divine": 0.0000929402801,
        "Absurd": 0.000009294114391
      }
    },
    {
      "egg_level": 10,
      "chances": {
        "Common": 0.04040473611,
        "Rare": 0.2289601713,
        "Epic": 0.6542460298,
        "Legendary": 0.07041230613,
        "Mythic": 0.005665087714,
        "Divine": 0.0002833346665,
        "Absurd": 0.00002833426948
      }
    },
    {
      "egg_level": 14,
      "chances": {
        "Common": 0.01504668531,
        "Rare": 0.08526455007,
        "Epic": 0.5684303338,
        "Legendary": 0.3048649644,
        "Mythic": 0.02501585336,
        "Divine": 0.001252361273,
        "Absurd": 0.0001252518153
      }
    },
    {
      "egg_level": 20,
      "chances": {
        "Common": 0.002556108941,
        "Rare": 0.01448461733,
        "Epic": 0.09656411556,
        "Legendary": 0.6437607704,
        "Mythic": 0.2298427875,
        "Divine": 0.0116274956,
        "Absurd": 0.001164104699
      }
    },
    {
      "egg_level": 28,
      "chances": {
        "Common": 0.0003821937764,
        "Rare": 0.002165764733,
        "Epic": 0.01443843155,
        "Legendary": 0.09625621034,
        "Mythic": 0.6417080689,
        "Divine": 0.2223017056,
        "Absurd": 0.02274762501
      }
    },
    {
      "egg_level": 45,
      "chances": {
        "Common": 0.0003821937764,
        "Rare": 0.002165764733,
        "Epic": 0.01443843155,
        "Legendary": 0.09625621034,
        "Mythic": 0.6417080689,
        "Divine": 0.2223017056,
        "Absurd": 0.02274762501
      }
    }
  ],
  "sizes": {
    "min": 100,
    "max": 1000,
    "step": 50,
    "odds": [
      {
        "size": 100,
        "chance": 0.4975022827
      },
      {
        "size": 150,
        "chance": 0.2487511414
      },
      {
        "size": 200,
        "chance": 0.1243755707
      },
      {
        "size": 250,
        "chance": 0.06218778534
      },
      {
        "size": 300,
        "chance": 0.03109389267
      },
      {
        "size": 350,
        "chance": 0.01554694634
      },
      {
        "size": 400,
        "chance": 0.007773473168
      },
      {
        "size": 450,
        "chance": 0.003886736584
      },
      {
        "size": 500,
        "chance": 0.001943368292
      },
      {
        "size": 550,
        "chance": 0.001554694634
      },
      {
        "size": 600,
        "chance": 0.001243755707
      },
      {
        "size": 650,
        "chance": 0.0009950045655
      },
      {
        "size": 700,
        "chance": 0.0007960036524
      },
      {
        "size": 750,
        "chance": 0.0006368029219
      },
      {
        "size": 800,
        "chance": 0.0005094423375
      },
      {
        "size": 850,
        "chance": 0.00040755387
      },
      {
        "size": 900,
        "chance": 0.000326043096
      },
      {
        "size": 950,
        "chance": 0.0002608344768
      },
      {
        "size": 1000,
        "chance": 0.0002086675814
      }
    ]
  },
  "foil_one_in": 40,
  "mutations": [
    {
      "name": "Shiny",
      "one_in": 40,
      "color": "#FFFAC8",
      "effect": "+40% income"
    },
    {
      "name": "Neon",
      "one_in": 60,
      "color": "#3CF0FF",
      "effect": "+50% income"
    },
    {
      "name": "Candy",
      "one_in": 80,
      "color": "#FF82BE",
      "effect": "+60% income"
    },
    {
      "name": "Golden",
      "one_in": 120,
      "color": "#FFC828",
      "effect": "+100% income"
    },
    {
      "name": "Toxic",
      "one_in": 150,
      "color": "#82EB3C",
      "effect": "+120% income"
    },
    {
      "name": "Giant",
      "one_in": 200,
      "color": "#FF9646",
      "effect": "+150% income, huge size"
    },
    {
      "name": "Crystal",
      "one_in": 300,
      "color": "#8CDCFF",
      "effect": "+200% income"
    },
    {
      "name": "Phantom",
      "one_in": 400,
      "color": "#AAB4DC",
      "effect": "+300% income"
    },
    {
      "name": "Rainbow",
      "one_in": 600,
      "color": "#FF78FF",
      "effect": "+400% income"
    },
    {
      "name": "Void",
      "one_in": 1000,
      "color": "#9650EB",
      "effect": "+500% income"
    },
    {
      "name": "Quantum",
      "one_in": 1500,
      "color": "#50E6E6",
      "effect": "+600% income"
    },
    {
      "name": "Hologram",
      "one_in": 2000,
      "color": "#5AC8FF",
      "effect": "+700% income"
    },
    {
      "name": "Astral",
      "one_in": 4000,
      "color": "#7882FF",
      "effect": "+1000% income"
    },
    {
      "name": "Eclipse",
      "one_in": 6000,
      "color": "#FF8C3C",
      "effect": "+1400% income"
    },
    {
      "name": "Celestial",
      "one_in": 8000,
      "color": "#FFE082",
      "effect": "+1600% income"
    },
    {
      "name": "Galactic",
      "one_in": 20000,
      "color": "#825AFF",
      "effect": "+2000% income"
    },
    {
      "name": "Supernova",
      "one_in": 50000,
      "color": "#FF6E5A",
      "effect": "+2500% income"
    },
    {
      "name": "Seraphic",
      "one_in": 100000,
      "color": "#FFF4CE",
      "effect": "+3000% income"
    }
  ],
  "duelists": [
    {
      "name": "Pip the Rookie",
      "team": [
        "Kindlepaw",
        "Ironbleat",
        "Pyrewing"
      ]
    },
    {
      "name": "Juno Sparks",
      "team": [
        "Boltbun",
        "Kindlepaw",
        "Glazewing"
      ]
    },
    {
      "name": "Bram Stoneheart",
      "team": [
        "Mossmane",
        "Ironbleat",
        "Coralback"
      ]
    },
    {
      "name": "Captain Freya",
      "team": [
        "Glazewing",
        "Coralback",
        "Breezebill"
      ]
    },
    {
      "name": "Magnus Ironveil",
      "team": [
        "Ironbleat",
        "Boltbun",
        "Mossmane"
      ]
    },
    {
      "name": "Orlenna the Mage",
      "team": [
        "Starhart",
        "Kindlepaw",
        "Glazewing"
      ]
    }
  ],
  "trails": [
    "Dust Trail",
    "Breeze Trail",
    "Splash Trail",
    "Ember Trail",
    "Frost Trail",
    "Spark Trail",
    "Bloom Trail",
    "Prism Trail",
    "Comet Trail",
    "Galaxy Trail",
    "Royal Trail",
    "Shadow Trail",
    "Candy Trail",
    "Aurora Trail"
  ],
  "auras": [
    "Fireflies",
    "Petal Storm",
    "Star Swirl"
  ]
};
