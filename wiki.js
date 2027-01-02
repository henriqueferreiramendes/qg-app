// A Biblioteca do QG: os livros, a ficha de cada coisa do jogo e a busca. Este arquivo só é carregado quando alguém precisa dele.
// Os textos estão em livro1.txt e livro2.txt. Os números das fichas vêm de especies.txt e golpes.txt, feitos com os dados públicos do jogo.
const WIKI=(()=>{
// ---------- dados ----------
const recarga=p=>p<=100?10+(p-15)*20/85:30+(p-100)*.06;
const GOLPES=`Magical Leaf|3|E|30
Absorb|3|E|40
Syrup Bomb|3|E|55
Sludge|7|E|70
Energy Ball|3|E|90
Malignant Chain|7|E|100
Solar Beam|3|E|120
Smog|7|E|30
Acid Spray|7|E|40
Grassy Glide|3|F|55
Syrup Bomb|3|E|60
Flower Trick|3|F|70
Trop Kick|3|F|70
Giga Drain|3|E|75
Poison Jab|7|F|80
Grass Knot|3|E|100
Petal Bloom|3|E|600
Absorb|3|E|25
Mega Drain|3|E|40
Clear Smog|7|E|50
Leaf Tornado|3|E|65
Grass Pledge|3|E|80
Belch|7|E|120
Chloroblast|3|E|150
Verdant Storm|3|E|150
Toxic Deluge|7|E|600
Fire Spin|1|E|30
Ember|1|E|45
Incinerate|1|E|55
Lava Plume|1|E|80
Flamethrower|1|E|90
Inferno|1|E|100
Overheat|1|E|120
Flame Charge|1|F|55
Incinerate|1|E|60
Flame Burst|1|E|70
Burning Jealousy|1|E|70
Mystical Fire|1|E|75
Fire Pledge|1|E|80
Armor Cannon|1|E|120
Ignition Point|1|E|600
Ember|1|E|40
Flame Burst|1|E|55
Air Slash|9|E|75
Hurricane|9|E|120
Eruption|1|E|150
Mind Blown|1|E|150
Massive Hurricane|9|E|600
Whirlpool|2|E|30
Aqua Jet|2|F|45
Chilling Water|2|E|55
Dive|2|F|80
Bouncy Bubble|2|E|90
Crabhammer|2|F|100
Hydro Pump|2|E|120
Surging Strikes|2|F|25
Water Gun|2|E|40
Water Pulse|2|E|60
Aqua Cutter|2|F|70
Razor Shell|2|F|75
Relic Song|0|E|75
Muddy Water|2|E|90
Cyclonic Tide|2|F|600
Flip Turn|2|F|60
Dive|2|F|75
Waterfall|2|F|80
Aqua Tail|2|F|90
Origin Pulse|2|E|120
Wave Crash|2|F|120
Tidal Surge|2|E|150
Water Spout|2|E|150
Hydro Cannon|2|E|600
Fury Cutter|11|F|35
Fell Stinger|11|F|45
Bug Bite|11|F|55
Lunge|11|F|80
Leech Life|11|F|90
First Impression|11|F|100
Attack Order|11|F|120
Infestation|11|E|25
Fury Cutter|11|F|40
Struggle Bug|11|E|50
Silver Wind|11|E|60
Signal Beam|11|E|75
Leech Life|11|F|80
Pollen Puff|11|E|90
Bug Buzz|11|E|120
Hive Crush|11|E|600
Fury Cutter|11|E|40
Oblivion Wing|9|E|80
Swarm Pulse|11|E|150
Pin Missile|11|F|30
Fell Stinger|11|F|50
Cross Poison|7|F|70
Toxic Ram|7|F|100
Poison Sting|7|F|25
Bug Bite|11|F|60
Skitter Smack|11|F|70
First Impression|11|F|90
Pin Missile|11|F|25
U-turn|11|F|70
Lunge|11|F|90
Gunk Shot|7|F|120
Bee Swarm|11|F|150
Hive Crush|11|F|600
Toxic Deluge|7|F|600
Peck|9|F|35
Dual Wingbeat|9|F|40
Tackle|0|F|50
Wing Attack|9|F|70
Fly|9|F|90
Hyper Drill|0|F|100
Brave Bird|9|F|120
Aerial Ace|9|F|25
Acrobatics|9|F|55
Pluck|9|F|60
Chip Away|0|F|70
Bounce|9|F|85
Floaty Fall|9|F|90
Thrash|0|F|120
Massive Hurricane|9|F|600
Dual Wingbeat|9|F|35
Pluck|9|F|45
Chatter|9|E|55
Air Cutter|9|E|60
Air Slash|9|E|90
Double-Edge|0|F|120
Skyfall Dive|9|F|150
Ultimate Force|0|F|600
Barrage|0|F|25
Quick Attack|0|F|40
Crush Grip|0|F|50
Bide|0|F|60
Super Fang|0|F|72
Body Slam|0|F|85
Take Down|0|F|90
Bind|0|F|25
Cut|0|F|50
Facade|0|F|65
Strength|0|F|75
Endeavor|0|F|120
Comet Punch|0|F|150
Giga Impact|0|F|600
Wing Attack|9|F|60
Drill Peck|9|F|75
Aerial Ace|9|F|30
Peck|9|F|40
Flail|0|F|50
Drill Peck|9|F|80
Poison Tail|7|F|45
Poison Fang|7|F|50
Barb Barrage|7|F|60
Dire Claw|7|F|80
Caustic Slam|7|F|120
Dire Claw|7|F|90
Venom Crash|7|F|150
Noxious Torque|7|F|600
Shock Wave|4|E|25
Thunder Shock|4|E|40
Electroweb|4|E|55
Parabolic Charge|4|E|65
Volt Switch|4|E|70
Overdrive|4|E|80
Buzzy Buzz|4|E|90
Double Shock|4|F|120
Mega Thunderstorm|4|E|600
Nuzzle|4|F|25
Zippy Zap|4|F|50
Spark|4|F|65
Electro Ball|4|E|72
Discharge|4|E|80
Wild Charge|4|F|90
Thunder|4|E|120
Volt Tackle|4|F|120
Ion Cannon|4|E|150
Bolt Strike|4|F|600
Static Overload|4|E|600
Bone Rush|8|F|25
Bonemerang|8|F|45
Bone Club|8|F|55
Bulldoze|8|F|60
Stomping Tantrum|8|F|75
Dig|8|F|80
Earthquake|8|F|100
Fissure|8|F|120
Crossing Fissure|8|F|600
Sand Tomb|8|F|40
Bonemerang|8|F|50
Precipice Blades|8|F|120
Tectonic Slam|8|F|150
Land's Wrath|8|F|600
Poison Sting|7|F|30
Poison Tail|7|F|50
Sludge Wave|7|E|95
Mortal Spin|7|F|30
Poison Fang|7|F|45
Disarming Voice|17|E|25
Fairy Wind|17|E|40
Draining Kiss|17|E|50
Round|0|E|60
Spirit Break|17|F|75
Alluring Voice|17|E|80
Misty Explosion|17|E|100
Fleur Cannon|17|E|120
Starlight Charm|17|E|600
Pixie Dust|17|E|30
Dazzling Gleam|17|E|65
Sparkly Swirl|17|E|75
Moonblast|17|E|95
Disarming Voice|17|E|120
Lunar Nova|17|E|150
Light of Ruin|17|E|600
Fire Spin|1|E|35
Burning Jealousy|1|E|55
Fiery Dance|1|E|80
Flame Charge|1|F|50
Fire Fang|1|F|65
Fire Lash|1|F|80
Heat Crash|1|F|90
Flare Blitz|1|F|120
Blast Burn|1|F|600
Double Slap|0|F|25
Covet|0|F|60
Mega Punch|0|F|80
Hyper Voice|0|E|90
Echoed Voice|0|E|35
Terrain Pulse|0|E|45
Round|0|E|55
Tera Blast|0|E|65
Swift|0|E|70
Dazzling Gleam|17|E|80
Techno Blast|0|E|120
Hyper Beam|0|E|150
Ultimate Force|0|E|600
Absorb|3|E|30
Magical Leaf|3|E|40
Acid Spray|7|E|50
Petal Dance|3|E|120
Venoshock|7|E|65
Grass Knot|3|E|70
Giga Drain|3|E|80
Magical Leaf|3|E|96
Power Whip|3|F|120
Fury Cutter|11|F|55
X-Scissor|11|F|65
Petal Bloom|3|F|600
Pounce|11|F|35
Struggle Bug|11|E|45
Silver Wind|11|E|55
Signal Beam|11|E|65
Bug Bite|11|E|75
Sludge Bomb|7|E|85
Sand Tomb|8|F|35
Bulldoze|8|F|50
Bone Club|8|F|65
Feint|0|F|30
Fake Out|0|F|40
Razor Wind|0|E|80
Hyper Roar|0|E|120
Tail Slap|0|F|25
Echoed Voice|0|E|40
Super Fang|0|F|50
Stomp|0|F|65
Tera Blast|0|E|80
Skull Bash|0|F|120
Water Shuriken|2|E|25
Chilling Water|2|E|50
Brine|2|E|70
Hydro Steam|2|E|80
Cyclonic Tide|2|E|600
Surf|2|E|85
Rock Smash|6|F|35
Power-Up Punch|6|F|40
Counter|6|F|55
Brick Break|6|F|75
Sacred Sword|6|F|90
Cross Chop|6|F|100
Close Combat|6|F|120
Double Kick|6|F|30
Low Kick|6|F|55
Upper Hand|6|F|65
Body Press|6|F|80
Superpower|6|F|120
Meteor Assault|6|F|600
Meteor Fists|6|F|600
Flame Wheel|1|F|60
Fire Fang|1|F|70
Blaze Kick|1|F|85
Fire Punch|1|F|75
Brine Cut|2|F|35
Yawn|2|F|55
Jet Punch|2|F|60
Clamp|2|F|35
Low Sweep|6|F|65
Riptide Slam|2|F|150
Stored Power|10|E|30
Twin Beam|10|E|40
Confusion|10|E|50
Eerie Spell|10|E|80
Psychic|10|E|90
Dream Eater|10|E|100
Future Sight|10|E|120
Stored Power|10|E|25
Mirror Coat|10|E|55
Psybeam|10|E|65
Mystical Power|10|E|70
Psyshock|10|E|80
Glitzy Glow|10|E|90
Mental Singularity|10|E|600
Dream Eater|10|E|55
Psychic Noise|10|E|75
Zen Headbutt|10|E|80
Psystrike|10|E|100
Synchronoise|10|E|120
Psycho Boost|10|E|150
Prismatic Laser|10|E|600
Power-Up Punch|6|F|35
Mach Punch|6|F|40
Rock Smash|6|F|50
Drain Punch|6|F|90
Dynamic Punch|6|F|100
Arm Thrust|6|F|25
Seismic Toss|6|F|55
Circle Throw|6|F|60
Reversal|6|F|70
Submission|6|F|80
Axe Kick|6|F|120
Storm Throw|6|F|60
Low Sweep|6|F|80
Focus Punch|6|F|150
Razor Leaf|3|F|55
Leaf Blade|3|F|90
Bullet Seed|3|F|25
Leafage|3|F|40
Needle Arm|3|F|60
Frenzy Plant|3|F|600
Leaf Tornado|3|E|70
Bramble Crush|3|F|150
Bubble|2|E|40
Water Gun|2|E|50
Shell Side Arm|7|E|85
Whirlpool|2|E|35
Liquidation|2|F|85
Dive|2|F|90
Rollout|12|F|30
Smack Down|12|F|45
Rock Throw|12|F|50
Bulldoze|8|F|70
Mighty Cleave|12|F|95
Boulder Rush|12|F|120
Salt Cure|12|F|40
Stone Axe|12|F|65
Diamond Storm|12|F|100
Stone Edge|12|F|120
Crumbling Rain|12|F|600
Rock Blast|12|F|25
Rock Tomb|12|F|60
Rock Slide|12|F|75
Rock Wrecker|12|F|150
Cinder Tap|1|F|25
Flare Jab|1|F|40
Bitter Blade|1|F|90
Ignition Point|1|F|600
Fire Spin|1|F|30
Flame Charge|1|F|45
Fire Fang|1|F|55
Sacred Fire|1|F|100
Pyro Ball|1|F|120
Blazing Charge|1|F|150
Zen Headbutt|10|F|80
Psyblade|10|F|120
Psybeam|10|E|70
Expanding Force|10|E|80
Shock Wave|4|E|30
Charge Beam|4|E|50
Flash Cannon|16|E|80
Chrome Beam|16|E|100
Zap Cannon|4|E|120
Mirror Shot|16|E|65
Steel Wing|16|F|70
Dragon Ascent|9|F|120
Sky Attack|9|F|600
Aqua Jet|2|F|40
Ice Beam|5|E|90
Freeze Shock|5|F|120
Glacial Lance|5|F|600
Aqua Step|2|F|80
Razor Shell|2|F|65
Icicle Crash|5|F|85
Liquidation|2|F|95
Wisp Flicker|13|E|30
Infernal Parade|13|E|45
Night Shade|13|E|55
Bitter Malice|13|E|90
Moongeist Beam|13|E|120
Shadow Sneak|13|F|40
Infernal Parade|13|E|60
Bitter Malice|13|E|75
Shadow Ball|13|E|80
Untold Nightmare|13|E|600
Shadow Punch|13|E|25
Ominous Wind|13|E|45
Hex|13|E|65
Phantom Wail|13|E|150
Drill Run|8|F|80
Headlong Rush|8|F|120
Mind Strike|10|F|45
Psycho Cut|10|F|70
Psyshield Bash|10|F|80
Mind Slam|10|F|90
Mental Singularity|10|F|600
Kinetic Rush|10|F|60
Psyshield Bash|10|F|70
Psycho Cut|10|F|80
Mind Crusher|10|F|150
Psychic Fangs|10|F|600
Frost Power|2|F|120
Hydro Cannon|2|F|600
Rising Voltage|4|E|70
Electro Ball|4|E|96
Electro Ball|4|E|60
Thunderbolt|4|E|90
Bolt Strike|4|E|600
Apple Acid|3|E|80
Leaf Tornado|3|E|55
Low Kick|6|F|45
Reversal|6|F|55
Drain Punch|6|F|75
Brick Break|6|F|80
Collision Course|6|F|100
Low Kick|6|F|80
Brick Break|6|F|90
Tackle|0|F|40
Hidden Power|0|E|60
Blood Moon|0|E|600
Sludge|7|E|65
Poison Jab|7|F|90
Bulldoze|8|F|45
Smack Down|12|F|50
High Horsepower|8|F|95
Thousand Waves|8|F|90
Terrain Pulse|0|E|50
Mega Onslaught|0|E|600
Double Hit|0|F|35
Pound|0|F|50
Headbutt|0|F|70
Last Resort|0|F|150
Bubble Beam|2|E|70
Hydro Pump|2|E|100
Snipe Shot|2|E|80
Waterfall|2|F|75
Water Gun|2|E|35
Brine|2|E|55
Octazooka|2|E|65
Surf|2|E|90
Brine|2|E|65
Confusion|10|E|45
Mega Swarm|11|F|600
Powder Snow|5|E|35
Frost Breath|5|E|45
Icy Wind|5|E|55
Aurora Beam|5|E|65
Freezy Frost|5|E|85
Blizzard|5|E|120
Absolute Zero|5|E|150
Ice Time|5|E|600
Revenge|11|F|70
Bug Buzz|11|F|120
Megahorn|11|F|600
Horn Attack|0|F|65
Facade|0|F|70
Raging Bull|0|F|90
Giga Impact|0|F|150
Blood Moon|0|F|600
Bubble Beam|2|E|65
Dive|2|F|65
Bounce|9|F|75
Waterfall|2|F|65
Avalanche|5|F|70
Pay Day|0|F|40
Electro Ball|4|E|55
Flame Wheel|1|F|45
Temper Flare|1|F|75
Weather Ball|0|E|45
Judgment|0|E|100
Ancient Power|12|E|60
Water Pulse|2|E|70
Brine|2|E|80
Power Gem|12|E|120
Rock Blast|12|E|25
Rollout|12|E|40
Rock Throw|12|E|50
Rock Slide|12|E|80
Diamond Storm|12|E|100
Gem Storm|12|E|150
Meteor Beam|12|E|600
Rock Slide|12|F|80
Head Smash|12|F|150
Rock Throw|12|F|45
Rock Tomb|12|F|55
Smack Down|12|F|60
Stone Edge|12|F|85
Rock Wrecker|12|F|120
Head Charge|0|F|120
Ice Ball|5|F|30
Gust|9|E|40
Avalanche|5|F|60
Ice Hammer|5|F|100
Mountain Gale|5|F|100
Glacial Lance|5|E|600
Wildbolt Storm|4|E|100
Sky Dive|9|E|600
Volt Surge|4|E|600
Ember|1|E|50
Solar Flare|1|E|600
Dual Chop|14|F|35
Dragon Darts|14|F|45
Breaking Swipe|14|F|55
Dragon Tail|14|F|70
Dragon Hammer|14|F|90
Dragon Rush|14|F|100
Outrage|14|F|120
Scale Shot|14|F|25
Dual Chop|14|F|40
Dragon Darts|14|F|50
Dragon Tail|14|F|60
Dragon Pulse|14|E|85
Spacial Rend|14|E|100
Draco Meteor|14|E|120
Eternal Dragon|14|F|600
Dragon Claw|14|F|80
Aerial Ace|9|F|120
Draconic Soul|14|F|300
Mist Ball|10|E|95
Photon Geyser|10|E|100
Mind Pulse|10|E|600
Psycho Cut|10|F|65
Freezing Glare|10|E|90
Mind Pulse|10|F|600
Prismatic Laser|10|F|600
Ivy Cudgel|3|F|100
Seed Bomb|3|F|80
Petal Blizzard|3|F|90
Magical Leaf|3|E|60
Seed Bomb|3|F|75
Petal Blizzard|3|F|85
Solar Blade|3|F|120
Blast Burn|1|E|600
Liquidation|2|F|80
Aqua Jet|2|F|35
Flip Turn|2|F|45
Liquidation|2|F|75
Tidal Surge|2|F|150
Fury Swipes|0|F|25
Slam|0|F|80
Facade|0|F|55
Super Fang|0|F|65
Body Slam|0|F|75
Gust|9|E|35
Air Cutter|9|E|45
Oblivion Wing|9|E|65
Air Slash|9|E|80
Aeroblast|9|E|100
Cyclone Burst|9|E|150
Silver Wind|11|E|45
Pollen Puff|11|E|85
Bug Buzz|11|E|90
Nuzzle|4|F|30
Spark|4|F|70
Thunder|4|E|100
Disarming Voice|17|E|30
Sparkly Swirl|17|E|90
Moonblast|17|E|100
Springtide Storm|17|E|100
Swift|0|E|120
Dream Eater|10|E|85
Zen Headbutt|10|E|65
Electro Drift|4|E|100
Electroweb|4|E|60
Trailblaze|3|F|50
Magical Leaf|3|E|120
Frenzy Plant|3|E|600
Rollout|12|F|40
Mighty Cleave|12|F|85
Meteor Beam|12|F|120
Rock Wrecker|12|F|600
Bullet Seed|3|F|30
Bounce|9|F|100
Energy Ball|3|E|85
Struggle Bug|11|E|35
Infestation|11|E|40
Heart Stamp|10|E|55
Dusk Needle|15|E|30
Fling|15|F|40
Snarl|15|E|55
Knock Off|15|F|65
Night Daze|15|E|75
Dark Pulse|15|E|80
Foul Play|15|F|95
Baddy Bad|15|E|120
Pursuit|15|F|120
Midnight Ravage|15|F|150
Endless Hollow|15|F|600
Wicked Blow|15|E|600
Power Trip|15|F|25
Gloom Pulse|15|E|40
Assurance|15|F|60
Sucker Punch|15|F|70
Fiery Wrath|15|E|90
Endless Hollow|15|E|600
Scald|2|E|75
Surf|2|E|100
Grave Whisper|13|E|40
Infernal Parade|13|E|55
Night Shade|13|E|80
Phantom Pulse|13|E|100
Astral Barrage|13|E|600
Pounce|11|F|50
Gear Grind|16|F|50
Heavy Slam|16|F|120
Mega Forge|16|F|600
Weather Ball|0|E|50
Endeavor|0|F|80
Aerial Ace|9|F|70
Earthquake|8|F|85
Iron Head|16|F|75
Alloy Breaker|16|F|600
Pixie Jab|17|F|35
Sprite Kick|17|F|40
Charm Strike|17|F|50
Fae Strike|17|F|60
Glimmer Crash|17|F|85
Play Rough|17|F|90
Magical Torque|17|F|120
Starlight Charm|17|F|600
Disarming Voice|17|F|25
Fairy Wind|17|F|40
Draining Kiss|17|F|50
Dazzling Gleam|17|F|65
Alluring Voice|17|F|80
Fleur Cannon|17|F|120
Fae Hammer|17|F|150
Let's Snuggle Forever|17|F|600
Twineedle|11|F|25
Revenge|11|F|55
Steamroller|11|F|65
X-Scissor|11|F|80
Behemoth Bash|16|F|100
Struggle Bug|11|E|60
Megahorn|11|F|120
Beat Up|15|F|45
Payback|15|F|50
Fling|15|F|72
Comeuppance|15|F|80
Fury Swipes|0|F|30
Scratch|0|F|40
Slash|0|F|70
Bind|0|F|15
Fury Attack|0|F|15
Fury Swipes|0|F|18
Snore|0|E|50
Ice Shard|5|F|40
Avalanche|5|F|55
Ice Hammer|5|F|95
Triple Axel|5|F|25
Ice Fang|5|F|65
Ice Punch|5|F|75
Crystal Spray|12|E|50
Crumbling Rain|12|E|600
Bubble|2|E|35
Ice Beam|5|E|85
Blizzard|5|E|100
Sheer Cold|5|E|120
Metal Claw|16|F|35
Bullet Punch|16|F|40
Gyro Ball|16|F|55
Sky Drop|9|F|60
Metal Burst|16|F|80
Meteor Mash|16|F|90
Gigaton Hammer|16|F|150
Umbral Wave|15|E|60
Payback|15|E|35
Thief|15|E|45
Dark Pulse|15|E|65
Night Daze|15|E|85
Umbral Blast|15|E|150
Breaking Swipe|14|F|60
Glaive Rush|14|F|120
Draconic Soul|14|E|300
Eternal Dragon|14|E|600
Precipice Blades|8|F|600
Scratch|0|F|60
Vacuum Wave|6|E|35
Final Gambit|6|E|70
Aura Sphere|6|E|80
Meteor Fists|6|E|600
Freeze-Dry|5|E|70
Thunder Punch|4|F|75
Fusion Bolt|4|F|100
Cinder Tap|1|F|30
Flame Wheel|1|F|55
Cinder Barrage|1|E|100
Headbutt|0|F|55
Strength|0|F|90
Terrain Pulse|0|E|35
Tera Blast|0|E|75
Hyper Voice|0|E|85
Swift|0|E|100
Tera Starstorm|0|E|120
Giga Impact|0|E|600
Electro Shot|4|E|120
Voltage Blast|4|E|600
Magma Impact|1|F|600
Solar Flare|1|F|600
Tidal Vortex|2|E|600
Bite|15|F|60
Stone Edge|12|F|100
Fling|15|F|120
Bleakwind Storm|9|E|100
Raging Fury|1|F|120
Heart Stamp|10|F|55
Horn Leech|3|F|75
Astral Burst|10|E|600
Leaf Storm|3|E|120
Grass Knot|3|E|40
Heat Crash|1|F|60
Aura Sphere|6|E|70
Seismic Toss|6|F|120
V-create|1|F|150
Yawn|2|F|45
Frost Power|2|F|150
Bite|15|F|55
Crunch|15|F|80
Brutal Swing|15|F|60
Lash Out|15|F|75
Darkest Lariat|15|F|85
Hyperspace Fury|15|F|100
Baddy Bad|15|F|120
Wicked Blow|15|F|600
Slash|0|F|80
Flail|0|F|120
Twineedle|11|F|30
Bug Bite|11|F|72
Leech Life|11|E|80
Venoshock|7|E|70
Snap Trap|3|F|35
Branch Poke|3|F|40
Drum Beating|3|F|80
Dark Pulse|15|E|75
Mega Abyss|15|E|600
Lumina Crash|10|E|80
Wood Hammer|3|F|120
Scratch|0|F|35
False Swipe|0|F|40
Covet|0|F|55
Slash|0|F|55
Mega Kick|0|F|120
Shadow Punch|13|F|55
Team Slice|11|F|55
Phantom Force|13|F|90
Night Shade|13|F|100
Shadow Force|13|F|120
Bee Swarm|11|F|140
Sinister Arrow Raid|13|F|180
Untold Nightmare|13|F|600
Pound|0|F|35
Stomp|0|F|70
Uproar|0|E|100
Uproar|0|E|85
Force Palm|6|F|60
Seismic Toss|6|F|100
Reversal|6|F|90
Glimmer Crash|17|F|100
Pebble Burst|12|E|40
Power Gem|12|E|80
Geode Blast|12|E|100
Meteor Beam|12|E|120
Strength|0|F|80
Astonish|13|F|30
Shadow Claw|13|F|55
Last Respects|13|F|60
Night Slash|15|F|70
Shadow Bone|13|F|85
Poltergeist|13|F|120
Soul Reaper|13|F|150
Spirit Break|17|F|65
Metal Burst|16|F|75
Dazzling Gleam|17|F|80
Bullet Punch|16|F|35
Heavy Slam|16|F|40
Metal Claw|16|F|50
Iron Head|16|F|90
Steel Roller|16|F|120
Hard Press|16|F|60
Gear Grind|16|F|45
Smart Strike|16|F|65
Iron Tail|16|F|100
Rock Smash|6|F|40
Final Gambit|6|E|55
Counter|6|F|40
Vacuum Wave|6|E|50
Aura Burst|6|E|150
Electroweb|4|E|45
Electro Ball|4|E|65
Attack Order|11|E|120
Mega Swarm|11|E|600
Sludge Bomb|7|E|90
Flip Turn|2|F|55
Flame Charge|1|F|60
Temper Flare|1|F|80
Mega Mindbreak|10|E|600
Bulldoze|8|F|55
Bone Rush|8|F|40
Dragon Claw|14|F|75
Aerial Ace|9|F|55
Dragon Breath|14|E|60
Air Cutter|9|E|70
Fly|9|F|85
Quick Attack|0|F|35
Scratch|0|F|50
Poison Tail|7|F|35
Salt Cure|12|E|40
Rock Slide|12|E|75
Earth Power|8|E|120
Mud-Slap|8|E|25
Mud Shot|8|E|55
Earth Power|8|E|90
Crossing Fissure|8|E|600
Mud-Slap|8|E|40
Scorching Sands|8|E|80
Seismic Blast|8|E|150
Rock Tomb|12|F|45
Accelerock|12|F|40
Tidal Cascade|2|E|120
Mystic Maelstrom|2|E|600
Weather Ball|0|E|60
Last Respects|13|F|50
Rage Fist|13|F|60
Shadow Claw|13|F|70
Lick|13|F|30
Astral Barrage|13|F|600
Poltergeist|13|F|100
Soul-Stealing 7-Star Strike|13|F|600
Magical Leaf|3|E|25
Razor Leaf|3|F|60
Bite|15|F|45
Thief|15|F|60
Throat Chop|15|F|80
Mind Tap|10|F|30
Heart Stamp|10|E|60
Mirror Coat|10|E|70
Frost Breath|5|E|60
Ice Fang|5|F|70
Ice Spinner|5|F|80
Sheer Cold|5|E|70
Ice Spinner|5|F|90
Permafrost Smash|5|F|150
Freezy Frost|5|E|90
Powder Snow|5|E|40
Scald|2|E|80
Mega Maelstrom|2|E|600
Dragon Tail|14|F|55
Fly|9|F|75
Gear Grind|16|F|35
Mind Strike|10|F|55
Anchor Shot|16|F|80
Magnet Bomb|16|F|95
Psionic Smash|10|F|100
Confusion|10|F|35
Twin Beam|10|F|40
Psycho Cut|10|F|55
Psystrike|10|F|100
Geo Pulse|12|F|600
Meteor Beam|12|F|600
Ice Ball|5|E|30
Glaciate|5|E|65
Blizzard|5|E|110
Absolute Zero|5|E|120
Ice Burn|5|E|600
Permafrost|5|E|600
Tachyon Cutter|16|E|50
Sunsteel Strike|16|F|100
Steel Beam|16|E|120
Alloy Breaker|16|E|600
Alloy Surge|16|E|600
Make It Rain|16|F|600
Scale Shot|14|E|25
Twister|14|E|40
Roar of Time|14|E|600
Earthshock|8|F|600
Sandsear Storm|8|F|600
Dragon Pulse|14|E|90
Core Enforcer|14|E|100
Dragon Strike|14|E|600
Psycho Boost|10|F|600
Leaf Blade|3|F|85
Grove Rampage|3|F|150
Heat Wave|1|E|100
Wake-Up Slap|6|F|70
Flamethrower|1|E|85
Aura Sphere|6|E|90
Flash Cannon|16|E|75
Aerial Ace|9|F|28
Pluck|9|F|70
Take Down|0|F|85
Chitin Ray|11|E|100
Zippy Zap|4|F|45
Spark|4|F|55
Thunder Fang|4|F|65
Bolt Beak|4|F|85
Static Overload|4|F|600
Volt Breaker|4|F|150
Rock Throw|12|F|60
Stone Axe|12|F|70
Mega Landslide|12|F|600
Quartz Beam|12|E|75
Iron Head|16|F|80
Pebble Burst|12|E|35
Rock Tomb|12|F|70
Rock Slide|12|F|90
Energy Ball|3|E|75
Thunder Punch|4|F|80
Seed Flare|3|E|120
Hex|13|E|70
Air Cutter|9|E|55
Night Shade|13|E|85
Shadow Ball|13|E|90
Lick|13|E|30
Shadow Force|13|E|120
Mega Eclipse|13|E|600
Thief|15|F|45
Night Slash|15|F|55
Mega Abyss|15|F|600
Slash|0|F|65
Sucker Punch|15|F|80
Psyshock|10|E|75
Mind Slam|10|F|85
Heavy Slam|16|F|100
Tachyon Cutter|16|E|35
Gyro Ball|16|F|45
Mirror Shot|16|E|80
Flash Cannon|16|E|90
Diamond Storm|12|F|85
Weather Ball|0|E|35
Chatter|9|E|65
Tempest Gale|9|E|150
Breaking Swipe|14|F|45
Flail|0|F|55
Karate Chop|6|F|50
Counter|6|F|80
Vital Throw|6|F|30
Final Gambit|6|E|60
Fissure|8|F|40
Secret Sword|6|E|120
Razor Leaf|3|F|70
Ice Time|5|F|600
Icicle Spear|5|F|25
Ice Fang|5|F|55
Blizzard|5|F|100
Beat Up|15|F|120
Sheer Cold|5|F|120
Thunder Fang|4|F|55
Zing Zap|4|F|80
Supercell Slam|4|F|100
Aura Wheel|4|F|120
Burning Jealousy|1|E|65
Fire Blast|1|E|120
Fairy Wind|17|E|35
Pixie Dust|17|E|40
Alluring Voice|17|E|65
Swarm Beam|11|E|120
Freeze Shock|5|E|120
Swift|0|E|80
Stored Power|10|F|25
Psyshield Bash|10|F|65
Psyshock|10|F|80
Psychic|10|F|90
Smack Down|12|E|50
Icicle Crash|5|F|90
Tachyon Cutter|16|E|45
Gyro Ball|16|E|55
Fickle Beam|14|E|80
Behemoth Bash|16|E|100
Mirror Shot|16|E|70
Heat Wave|1|E|95
Hold Back|0|F|40
Ominous Wind|13|E|60
Spectral Thief|13|F|90
Poltergeist|13|F|110
Riptide Slam|2|F|120
Frost Power|2|F|200
Aqua Crash|2|F|600
Power Trip|15|E|25
Fling|15|E|40
Lash Out|15|E|75
Hyperspace Fury|15|E|100
Malicious Moonsault|15|E|180
Shadow Burst|15|E|600
Apple Acid|3|E|90
Chloroblast|3|F|600
Flame Wheel|1|F|70
Heat Crash|1|F|100
Temper Flare|1|F|90
Super Fang|0|F|55
Hyper Fang|0|F|80
Take Down|0|F|75
Bide|0|F|80
Super Fang|0|F|90
Crush Claw|0|F|75
Beat Up|15|F|55
Snarl|15|E|60
Dark Pulse|15|E|90
Vine Whip|3|F|60
Vine Whip|3|F|45
Fire Punch|1|F|80
Heat Wave|1|E|85
Bubble Beam|2|E|55
Rock Blast|12|F|30
Mud-Slap|8|E|20
Tackle|0|F|35
Pound|0|F|40
Tri Attack|0|E|75
Low Kick|6|F|40
Hammer Arm|6|F|95
Low Kick|6|F|56
Hammer Arm|6|F|100
Reversal|6|F|80
Focus Blast|6|E|120
Vital Throw|6|F|35
Revenge|6|F|45
Storm Throw|6|F|55
Reversal|6|F|120
Power-Up Punch|6|F|50
Counter|6|F|120
Chitin Crusher|11|F|150
Toxic Ram|7|F|95
Glitter Beam|17|E|65
Dazzling Gleam|17|E|75
Mega Bloom|3|E|600
Brick Break|6|F|65
Low Kick|6|F|70
High Jump Kick|6|F|120
Psionic Nova|10|E|150
Night Daze|15|E|90
Slam|0|F|65
Wing Attack|9|F|55
Mega Permafrost|5|E|600
Spark|4|F|80
Mega Thunderstorm|4|F|600
Pounce|11|F|45
Smart Strike|16|F|70
Electroweb|4|E|70
Gyro Ball|16|F|65
Iron Head|16|F|65
Metal Claw|16|F|45
Gear Grind|16|F|60
Steel Beam|16|F|600
Night Shade|13|E|50
Phantom Pulse|13|E|95
Night Shade|13|E|40
Overheat|1|E|130
Scale Shot|14|F|30
Wyrm Lash|14|F|65
Roar of Time|14|F|600
Mega Permafrost|5|F|600
Sand Burst|8|E|40
Mud Bomb|8|E|65
Discharge|4|E|75
Tremor Wave|8|E|90
Land's Wrath|8|E|600
Drain Punch|6|F|80
Reversal|6|F|40
Wyrm Lash|14|F|70
Shadow Claw|13|F|65
Stomping Tantrum|8|F|65
Power Trip|15|F|30
Assurance|15|F|45
Fling|15|F|70
Fury Attack|0|F|25
Horn Attack|0|F|80
Sky Attack|9|F|150
Aerial Ace|9|F|96
Bug Bite|11|F|45
Fling|15|F|35
Umbral Wave|15|E|50
Fickle Beam|14|E|75
Draco Deluge|14|E|120
Flamethrower|1|E|75
Vacuum Wave|6|E|40
Double Iron Bash|16|F|60
Focus Blast|6|E|600
Flora Burst|3|E|600
Beak Blast|9|F|100
Bleakwind Storm|9|E|600
Sky Attack|9|E|600
Sky Dive|9|F|600
Plasma Fists|4|F|100
Twister|14|E|35
Dragon Darts|14|E|50
Torch Song|1|E|80
Dragon Smash|14|F|600
Meteor Assault|6|E|600
Revelation Dance|0|E|90
Shredder Team|11|F|55
Signal Beam|11|E|90
Bug Impact|11|F|600
Timber Crash|3|F|150
Psychic|10|E|85
Surf|2|E|150
Super Fang|0|F|60
Headbutt|0|F|80
Flail|0|F|90
Scorching Sands|8|E|70
Bug Bite|11|F|70
Magical Torque|17|E|120
Mega Radiance|17|E|600
Apple Acid|3|E|75
Vital Throw|6|F|28
Egg Bomb|0|F|55
Gyro Ball|16|F|70
Phantom Force|13|F|100
Alloy Spark|16|E|40
Ironclad Crash|16|F|150
Alluring Voice|17|E|75
Charm Strike|17|F|60
Acid|7|E|40
Dragon Pulse|14|E|75
Sludge Wave|7|E|85
Water Pulse|2|E|55
Crabhammer|2|F|85
Aurora Beam|5|E|80
Ancient Power|12|E|45
Mighty Cleave|12|E|85
Acrobatics|9|F|70
Dragon Breath|14|E|55
Dragon Pulse|14|E|80
Flash Cannon|16|E|65
Doom Desire|16|E|150
Rage Fist|13|F|50
Spirit Shackle|13|F|75
Ice Ball|5|F|40
Ice Shard|5|F|50
Air Slash|9|E|65
Draco Slime|14|E|70
Mega Cataclysm|14|E|600
Fleur Cannon|17|E|600
Light of Ruin|17|F|600
Night Shade|13|E|45
Torrent Volley|2|E|100
Octazooka|2|E|70
Moonblast|17|E|85
Super Fang|0|F|40
Infestation|11|E|30
Pollen Puff|11|E|75
Stone Axe|12|F|80
High Horsepower|8|F|85
Toxic Torrent|7|E|150
Flail|0|F|40
Strength|0|F|65
Bullet Seed|3|F|40
Grass Knot|3|E|120
Strange Steam|17|E|75
Reversal|6|F|60
Night Shade|13|E|60
Astonish|13|E|30
Mud Shot|8|E|60
Ancient Power|12|E|70
Play Rough|17|F|85
Grim Rend|13|F|150
Dragon Tail|14|F|45
Draco Slime|14|E|65
Glitzy Glow|10|F|90
Rock Tomb|12|E|60
Mighty Cleave|12|E|95
Noxious Torque|7|E|600
Sky Uppercut|6|F|85
Bee Swarm|11|F|120
Swarm Pulse|11|E|120
Thunder|4|E|110
Plasma Fists|4|E|600
Steel Beam|16|E|600
Vine Smash|3|F|600
Psycho Boost|10|E|600
Gear Grind|16|E|50
Doom Desire|16|E|120
Low Kick|6|F|50
Venom Burst|7|E|600
Volt Switch|4|E|80
Discharge|4|E|90
Plasma Fists|4|F|600
Steel Roller|16|F|130
Alloy Surge|16|F|600
Blazing Torque|1|F|80
Night Slash|15|E|70
Pursuit|15|E|120
Triple Dive|2|F|30
Quartz Beam|12|E|90
Grassy Glide|3|F|45
Grav Apple|3|F|80
Mirror Coat|10|E|60
Sparkly Swirl|17|E|100
Payback|15|F|35
Darkest Lariat|15|F|90
Icy Wind|5|E|45
Gyro Ball|16|F|60
Fishious Rend|2|F|85
Alloy Spark|16|E|35
Mirror Shot|16|E|55
Shadow Punch|13|F|25
Order Up|14|F|80
Sparkly Swirl|17|F|90
Misty Explosion|17|F|100
Springtide Storm|17|F|100
Fleur Cannon|17|F|600
Combat Torque|6|F|600
Focus Blast|6|F|600
Blizzard|5|F|110
Permafrost Smash|5|F|120
Freeze Shock|5|F|600
Permafrost|5|F|600
Phantom Force|13|E|90
Spectral Thief|13|E|90
Poltergeist|13|E|110
Phantom Wail|13|E|120
Moongeist Beam|13|E|600
Soul-Stealing 7-Star Strike|13|E|600
Uproar|0|E|75
Syrup Bomb|3|E|45
Grass Knot|3|E|85
Charge Beam|4|E|35
Poison Fang|7|F|35
Mortal Spin|7|F|40
Pounce|11|E|45
Grit Shot|12|E|30
Quartz Beam|12|E|85
Submission|6|F|75
Dragon Breath|14|E|45
Fickle Beam|14|E|65
Snipe Shot|2|E|75
Core Enforcer|14|E|85
Counter|6|F|100
Kowtow Cleave|15|F|85
Hex|13|E|55
Sandsear Storm|8|E|600
Icicle Crash|5|F|75
Bullet Punch|16|E|35
Gear Grind|16|E|45
Shadow Ball|13|E|75
Meteor Mash|16|E|90
Dragon Rush|14|F|85
Matcha Gotcha|3|E|80
Metal Claw|16|E|35
Gyro Ball|16|E|45
Beat Up|15|E|45
Fiery Wrath|15|E|75
False Surrender|15|F|80
Sand Tomb|8|F|50
Low Kick|6|F|65
Meteor Mash|16|F|85
Dark Impact|15|E|600
Hidden Power|0|E|45
Feint Attack|15|F|60
Mud Bomb|8|E|80
Pin Missile|11|F|40
Ice Shard|5|F|35
Icicle Spear|5|F|40
Aurora Beam|5|E|55
Icy Wind|5|E|60
Mirror Coat|10|F|55
Acid Spray|7|E|35
Psyshock|10|E|90
Acid|7|E|35
Temper Flare|1|F|65
Fire Fang|1|F|80
Beat Up|15|F|60
Seismic Toss|6|F|60
Esper Wing|10|E|80
Scald|2|E|90
Mud Shot|8|E|45
Drill Run|8|E|80
Thousand Waves|8|E|90
Thunder Shock|4|F|40
Wild Charge|4|F|85
Eerie Spell|10|F|80
Mist Ball|10|F|95
Mind Crusher|10|F|120
Silver Wind|11|E|70
Arm Thrust|6|E|25
Submission|6|E|75
Sky Uppercut|6|E|85
Mud Bomb|8|E|70
Confusion|10|F|50
Psybeam|10|F|65
Mystical Power|10|F|70
Future Sight|10|F|120
Hex|13|E|80`.trim().split(/\r?\n/).map(l=>{const[nome,t,c,p]=l.split('|');return{nome,t:+t,c,p:+p}});
const ESP=`1|Bulbasaur|3.7|45.49.49.65.65.45|20|2.40|20|3000|248|0.3|200|0||||00010203040506
2|Ivysaur|3.7|60.62.63.80.80.60|40|3.80|40|8000|968|1.3|350|0||||0708090a0b0c0d0e0f060g
3|Venusaur|3.7|80.82.83.100.100.80|80||100|18000|3848|2.3|500|0||3003||0h0i0j0k0d0l040m060n0o0g0p
4|Charmander|1|39.52.43.60.50.65|20|5.40|20|3000|248|0.3|200|0||||0q0r0s0t0u0v0w
5|Charmeleon|1|58.64.58.80.65.80|40|6.80|40|8000|968|1.3|350|0||||0q0r0x0y0z1011120v1314
6|Charizard|1.9|78.84.78.109.85.100|80||100|18000|3848|2.3|500|0||3006,9006||0q15160y17120u1318191a141b
7|Squirtle|2|44.48.65.50.64.43|20|8.40|20|3000|248|0.3|200|0||||1c1d1e1f1g1h1i
8|Wartortle|2|59.63.80.65.80.58|40|9.80|40|8000|968|1.3|350|0||||1j1k1e1l1m1n1o1f1p1i1q
9|Blastoise|2|79.83.100.85.105.78|80||100|18000|3848|2.3|500|0||3009||1c1k1e1r1s1t1u1v1w1x1y1q1z
10|Caterpie|11|45.30.35.20.20.45|1|11.10|20|80|8|0.3|200|0||||20212223242526
11|Metapod|11|50.20.55.25.25.30|10|12.30|40|250|68|1.3|350|0||||2728292a2b2c2d2e2f
12|Butterfree|11.9|60.45.50.90.80.70|30||100|2000|548|2.3|500|0|11|||272g292a2b2h2d2e182i2f1b
13|Weedle|11.7|40.35.30.20.20.50|1|14.10|20|80|8|0.3|200|0||||2j282k2l242m26
14|Kakuna|11.7|45.25.50.25.25.35|10|15.30|40|250|68|1.3|350|0||||2n282k2o2p0e2q262f
15|Beedrill|11.7|65.90.40.45.80.75|30||100|2000|548|2.3|500|0||3015||2r282k2o2s0e2t262u2v2w2x
16|Pidgey|0.9|40.45.40.35.35.56|1|17.20|20|80|8|0.3|200|0||||2y2z3031323334
17|Pidgeotto|0.9|63.60.55.50.50.71|20|18.80|40|1500|248|1.3|350|0||||352z363738393a3b3c
18|Pidgeot|0.9|83.80.75.70.70.101|80||100|11500|3848|2.3|500|0||3018||3d3e3f3g382h3h3i183j1b3k
19|Rattata|0|30.56.35.25.35.72|1|20.30|40|80|8|0.2|200|0||||3l3m3n3o3p3q3r3i3k
20|Raticate|0|55.81.60.50.70.97|30||100|2000|548|1.2|350|0|0|||3s3m3t3u3v3q3r3i3w3x3y3k
21|Spearow|0.9|40.60.30.31.31.70|10|22.50|40|100|68|0.2|200|0||||2y2z363z40393r3i3c
22|Fearow|0.9|65.90.65.61.61.100|50||100|5100|1508|1.2|350|0|9|||41424337314432343i3j3c3k
23|Ekans|7|35.60.44.40.54.55|10|24.40|40|300|68|0.2|200|0||||2n4546472l482m492x
24|Arbok|7|60.95.69.65.79.80|40||100|3000|968|1.2|350|0|7|||2n4546472l0e4a492u4b4c2x
25|Pikachu|4|35.55.40.50.50.90|60|26.80,4026.100|40|8000|2168|1.3|350|0||||4d4e4f4g4h4i4j4k4l
26|Raichu|4|60.90.55.90.80.110|80||100|18000|3848|2.3|500|0||3026,9026||4m4e4n4o4p4q4r4s4t4u4v4w
27|Sandshrew|8|50.75.85.20.30.40|20|28.70|40|1000|248|0.2|200|0||||4x4y4z505152535455
28|Sandslash|8|75.100.110.45.55.65|60||100|11000|2168|1.2|350|0|8|||4x565750515253545859555a
29|Nidoran Female|7|55.47.52.40.40.41|10|30.30|20|125|68|0.3|200|0||||5b45460e4a2m49
30|Nidorina|7|70.62.67.55.55.56|30|31.80|40|2250|548|1.3|350|0||||2n085c472l0e5d2u0p
31|Nidoqueen|7.8|90.92.87.75.85.76|80||100|12250|3848|2.3|500|0||||4x565750510e53542u59552x
32|Nidoran Male|7|46.57.40.40.40.50|10|33.30|20|125|68|0.3|200|0||||5e5f5c0e4a2m49
33|Nidorino|7|61.72.57.55.55.65|30|34.80|40|2250|548|1.3|350|0||||2n085c472l0e5d2u4c
34|Nidoking|7.8|81.102.77.85.75.85|80||100|12250|3848|2.3|500|0||||2n4546502l0e4a2u584b5a4c
35|Clefairy|17|70.45.48.60.65.35|40|36.80|40|8000|968|1.3|350|0||||5g5h5i5j5k5l5m5n5o
36|Clefable|17|95.70.73.95.90.60|80||100|18000|3848|2.3|500|0||3036||5p5h5i5q5r5l5s5t5n5u5v5o
37|Vulpix|1|38.41.40.50.65.65|20|38.80|40|1000|248|0.2|200|0||||5w155x0y0z5y0u1314
38|Ninetales|1|73.76.75.81.100.100|100||100|11000|6008|1.2|350|0||||5w0r5z60106162630w196414
39|Jigglypuff|0.17|115.45.20.45.25.20|40|40.80|40|8000|968|1.3|350|0||||655h5i661o67683b3k
40|Wigglytuff|0.17|140.70.45.85.50.45|80||100|18000|3848|2.3|500|0|0|||696a6b6c6d6e685t6f6g5o6h
41|Zubat|7.9|40.45.35.30.40.55|10|42.40|20|120|68|0.3|200|0||||2y2z46443a2m34
42|Golbat|7.9|75.80.70.65.75.90|40|169.80|40|3000|968|1.3|350|0||||2n2z5c472l0e322u4c
43|Oddish|3.7|45.50.55.75.65.30|1|44.30|20|80|8|0.3|200|0||||6i6j6k0d04056l
44|Gloom|3.7|60.65.70.85.75.40|30|45.70,182.50|40|2250|548|1.3|350|0||||070i090a0d0e0f060g
45|Vileplume|3.7|75.80.85.110.90.50|60||100|12000|2168|2.3|500|0|3|||0h0i026m6n6o6p0m6l0n0g0p
46|Paras|11.3|35.70.55.45.55.25|1|47.50|40|60|8|0.2|200|0||||2r282k2o0b2c2t6q2w
47|Parasect|11.3|60.95.80.60.80.30|50||100|5060|1508|1.2|350|0|11|||2r216r6s0b2c2q266q2v2w6t
48|Venonat|11.7|60.55.50.40.55.45|20|49.60|40|1500|248|0.2|200|0||||6u282k472p2c2t492w
49|Venomoth|11.7|70.65.60.90.75.90|60||100|7250|2168|1.2|350|0|11|||276v6w6x6y6z2d0m2e2i2f0p
50|Diglett|8|10.55.25.35.45.95|10|51.40|40|200|68|0.2|200|0||||4x5657505152535455
51|Dugtrio|8|35.100.50.50.70.120|40||100|3000|968|1.2|350|0|8|||704y7172515253545859555a
52|Meowth|0|40.45.35.40.40.90|20|53.50|40|300|248|0.2|200|0||||73743n3o1o7568763k
53|Persian|0|65.70.60.65.65.115|50||100|3000|1508|1.2|350|0|0|||7778797a1o7b687c6f3x3y6h
54|Psyduck|2|50.52.48.65.50.55|20|55.70|40|1500|248|0.2|200|0||||7d1k7e1l7f7g1g1i7h
55|Golduck|2|80.82.78.95.80.85|80||100|11500|3848|1.2|350|0|2|||1c1k1e1l7f7i1p1i1v1x7h1z
56|Mankey|6|40.80.35.35.45.70|10|57.50|20|300|68|0.3|200|0||||7j7k7l7m7n7o7p
57|Primeape|6|65.105.60.60.70.95|30|979.100|40|5300|548|1.3|350|0||||7q7k7r7s7m7t7o7u7p7v7w
58|Growlithe|1|55.70.45.70.50.60|30|59.100|40|3500|548|0.2|200|0||||5w155z7x7y7z0u6314
59|Arcanine|1|90.110.80.100.80.95|100||100|29250|6008|1.2|350|0||||0q155z0y806162630w196414
60|Poliwag|2|40.50.40.40.40.90|1|61.30|20|80|8|0.3|200|0||||811d821m1u1h1w
61|Poliwhirl|2|65.65.65.50.50.90|30|62.80,186.70|40|3000|548|1.3|350|0||||1j1d82831m1f1u1w1q
62|Poliwrath|2.6|90.95.95.70.90.70|80||100|13000|3848|2.3|500|0||||841d82851n1t1u7p1w861q7w
63|Abra|10|25.20.15.105.55.90|10|64.50|20|800|68|0.3|200|0||||8788898a8b8c8d
64|Kadabra|10|40.35.30.120.70.105|50|65.100|40|5800|1508|1.3|350|0||||8e888f8g8h8i8j8d8k
65|Alakazam|10|55.50.45.135.95.120|100||100|15800|6008|2.3|500|0||3065||8e888l8g8m8n8o8d8p8q8k8r
66|Machop|6|70.80.50.35.35.35|20|67.40|20|2000|248|0.3|200|0||||8s8t8u7m8v8w7p
67|Machoke|6|80.100.70.50.60.45|40|68.80|40|7000|968|1.3|350|0||||8x8t8y8z90918w927w
68|Machamp|6|90.130.80.65.85.55|80||100|17000|3848|2.3|500|0||||8s8t8u937m948w927p957v7w
69|Bellsprout|3.7|50.75.35.70.30.40|1|70.30|20|80|8|0.3|200|0||||0001960e97056q
70|Weepinbell|3.7|65.90.50.85.45.55|30|71.70|40|2250|548|1.3|350|0||||9899099a0d0e5d069b
71|Victreebel|3.7|80.105.65.100.70.70|60||100|12000|2168|2.3|500|0||3071||986j96479c6o040m6q9d0g2x
72|Tentacool|2.7|40.40.35.50.100.70|10|73.80|40|300|68|0.2|200|0||||7d9e9f1l7f9g1g0m7h
73|Tentacruel|2.7|80.70.65.80.120.100|80||100|10000|3848|1.2|350|0||||9h1k821r039i9j2u1i1y7h2x
74|Geodude|12.8|40.80.100.30.30.20|1|75.40|20|300|8|0.3|200|0||||9k9l9m9n9o539p
75|Graveler|12.8|55.95.115.45.45.35|40|76.80|40|5000|968|1.3|350|0||||709q9m9r51679s9t9u
76|Golem|12.8|80.120.130.55.65.45|80||100|15000|3848|2.3|500|0|12|||9v9l9m9w9x529s549t9y559u
77|Ponyta|1|50.85.55.65.65.90|20|78.80|40|1500|248|0.2|200|0||||9za00x7x807za163a2
78|Rapidash|1|65.100.70.80.80.105|80||100|11500|3848|1.2|350|0|1|||a3a4a57x807za663a7a864a2
79|Slowpoke|2.10|90.65.65.40.40.15|10|80.60,199.100|40|400|68|0.2|200|0||||811d821r1ma91uaa1q
80|Slowbro|2.10|95.75.110.100.80.30|60||100|8000|2168|1.2|350|0||3080||8e88891labac8b8d1i8q7h8k
81|Magnemite|4.16|25.35.70.95.55.45|10|82.80|20|400|68|0.3|200|0||||ad4eaeaf4jagah
82|Magneton|4.16|50.60.95.120.70.70|80|462.100|40|10400|3848|1.3|350|0||||4d4e4faiaj4i4jah4l
83|Farfetchd|0.9|52.90.55.58.62.60|50||100|8000|1508|0.1|500|0|9|||352z363738393aak3b3jal3k
84|Doduo|0.9|35.85.45.35.35.75|10|85.60|40|600|68|0.2|200|0||||352z363738393a3i3c
85|Dodrio|0.9|60.110.70.60.60.110|60||100|5600|2168|1.2|350|0|9|||352z363738393a343w3j3c3k
86|Seel|2|65.45.55.45.70.45|20|87.60|40|2000|248|0.2|200|0||||81am7e1l1m1f1g1i1q
87|Dewgong|2.5|90.70.80.70.95.70|60||100|12000|2168|1.2|350|0|2|||1j1d1e1l1m1fanao1i1x7hap
88|Grimer|7|80.80.50.40.50.25|10|89.80|40|300|68|0.2|200|0||||5e4546472l482m492x
89|Muk|7|105.105.75.65.100.50|80||100|11000|3848|1.2|350|0|7|||5e4546472l0e4a492u4b4c2x
90|Shellder|2|30.65.100.45.25.40|10|91.60|40|200|68|0.2|200|0||||811d821r1naq1u1w1q
91|Cloyster|2.5|50.95.180.85.45.70|60||100|10200|2168|1.2|350|0||||1c1k1ear1masatao1i1x7hap
92|Gastly|13.7|30.35.30.100.35.80|20|93.50|20|3000|248|0.3|200|0||||auavaw03ax05ay
93|Haunter|13.7|45.50.45.115.55.95|50|94.100|40|8000|1508|1.3|350|0||||07azawb0b1b25dayb3
94|Gengar|13.7|60.65.60.130.75.110|100||100|18000|6008|2.3|500|0||3094||b4b5awb6b1b25d0mayb70pb3
95|Onix|12.8|35.45.160.30.45.70|60|208.100|40|6000|2168|0.2|200|0||||9v9q9m9r9xb89sb99u
96|Drowzee|10|60.48.45.43.90.42|30|97.60|40|1000|548|0.2|200|0||||8eba898gbbbcbd8dbe
97|Hypno|10|85.73.70.73.115.67|60||100|11000|2168|1.2|350|0|10|||8e888fbfbgbh8j8daabi8kbj
98|Krabby|2|30.105.90.25.25.50|10|99.60|40|200|68|0.2|200|0||||811d821r1naq1h1w1q
99|Kingler|2|55.130.115.50.50.75|60||100|5200|2168|1.2|350|0|2|||1j1d82831m1f1ubk1w861qbl
100|Voltorb|4|40.30.50.55.55.100|10|101.40|40|250|68|0.2|200|0||||4d4eae4gbm4qbnah4w
101|Electrode|4|60.50.70.80.80.150|40||100|3000|968|1.2|350|0|4|||4d4eaebo4h4qbp4sah4ubq4w
102|Exeggcute|3.10|60.40.80.60.45.40|10|103.100,4103.100|40|200|68|0.2|200|0||||0h0i890k0dbr048d0g
103|Exeggutor|3.10|95.95.85.125.75.55|100||100|10000|6008|1.2|350|0||||0h0ibs0a8hbr0f8d060n8k0g
104|Cubone|8|50.50.95.40.50.35|20|105.50,4105.100|40|1000|248|0.2|200|0||||4x5657505152535455
105|Marowak|8|60.80.110.50.80.45|50||100|11000|1508|1.2|350|0|8|||4x56577251525354b959555a
106|Hitmonlee|6|50.120.53.35.110.87|60||100|30000|2168|1.2|350|0|6|||7qbtbu85bvbwbx927p957v7w
107|Hitmonchan|6|50.105.79.35.110.76|60||100|30000|2168|1.2|350|0|6|||8x8t7l85bvbybz927p957v7w
108|Lickitung|0|90.55.75.60.75.30|60|463.100|40|30000|2168|0.2|200|0||||3lc03nc11o75683ic2
109|Koffing|7|40.65.95.60.45.35|10|110.60,5110.100|40|300|68|0.2|200|0||||07080j472l482m0m2x
110|Weezing|7|65.90.120.85.70.60|60||100|10000|2168|1.2|350|0|7|||07080jc32l48c40m2u4b4c0p
111|Rhyhorn|8.12|80.85.95.30.30.25|30|112.80|20|3000|548|0.3|200|0||||70c5c6b8c79s54
112|Rhydon|8.12|105.130.120.45.45.40|100|464.100|40|9409|6008|1.3|350|0||||9v9q575051b8c8b95a
113|Chansey|0|250.5.5.35.105.50|60|242.100|40|40000|2168|1.3|350|0||||6578c95j1o75686fca
114|Tangela|3|65.55.115.100.40.60|50|465.100|40|10000|1508|0.2|200|0||||0h6j020k0dbr046l0g
115|Kangaskhan|0|105.95.80.40.80.90|80||100|60000|3848|0.1|500|0||3115||cb74cc7acd3q3r3i7cce3y3k
116|Horsea|2|30.40.70.70.25.60|10|117.50|20|200|68|0.3|200|0||||1c1k7ecf1gcg1v
117|Seadra|2|55.65.95.95.45.85|50|230.100|40|5500|1508|1.3|350|0||||1c1k1e1l1mch1p1i1z
118|Goldeen|2|45.67.60.35.50.63|10|119.50|40|200|68|0.2|200|0||||811d821r1maq1u1w1q
119|Seaking|2|80.92.65.65.80.68|50||100|3000|1508|1.2|350|0|2|||811d821rciaq1ubk1w861qbl
120|Staryu|2|30.45.55.70.55.85|20|121.80|40|400|248|0.2|200|0||||cj9eckclcf7gcm1i7h
121|Starmie|2.10|60.75.85.100.85.115|80||100|10000|3848|1.2|350|0||3121||1c1k1ecn8hch1p8d1i1x1z8k
122|Mr. Mime|10.17|40.45.65.100.120.90|80||100|40000|3848|1.2|350|0|10|||8eco8f8g8m6e8b5t8d8q8r5o
123|Scyther|11.9|70.110.80.55.80.105|100|212.80,900.100|40|60000|6008|0.2|200|0||||2r282k2o2p2c3234cp
124|Jynx|5.10|65.50.35.115.95.95|100||100|60000|6008|1.2|350|0|5|||cqcrcsct8mcuancv8dcwcx8k
125|Electabuzz|4|65.83.57.95.85.105|100|466.100|40|60000|6008|1.3|350|0||||4d4e4f4g4h4i4j4k4l
126|Magmar|1|65.95.57.100.85.93|100|467.100|40|60000|6008|1.3|350|0||||0q0r0x601112a61314
127|Pinsir|11|65.125.100.55.70.85|100||100|40000|6008|0.1|500|0||3127||2r282k2ocy232426cz2v2wd0
128|Tauros|0|75.100.95.40.70.110|60||100|5000|2168|0.1|500|0|0|||3lc03nd1d23qd33i3bd4d53k
129|Magikarp|2|20.10.55.15.20.80|1|130.100|40|80|8|0.2|200|0||||7d9e1ed67f7g1g1i7h
130|Gyarados|2.9|95.125.79.60.100.81|100||100|27500|6008|1.2|350|0||3130||841d82d7d81t1u341w861q3c
131|Lapras|2.5|130.85.80.85.95.60|100||100|60000|6008|0.1|500|0||||1c1k1ed9da1fatao1i1x7hap
132|Ditto|0|48.48.48.48.48.48|50||100|6207|1508|0.1|500|0|0|||77db3n3o1o75683i6f6g3y6h
133|Eevee|0|55.55.50.45.65.55|20|134.80,135.80,136.80,196.80,197.80,470.80,471.80,700.80|40|45000|248|0.2|200|0||||3l3m3n66383q3r3i3k
134|Vaporeon|2|130.65.60.110.95.65|80||100|25000|3848|1.2|350|0||||1c1k1ed67f7g1g1i1v1y7h1z
135|Jolteon|4|65.65.60.110.95.130|80||100|25000|3848|1.2|350|0||||4d4edc4g4h4qbp4sah4ubq4w
136|Flareon|1|65.130.60.95.110.65|80||100|25000|3848|1.2|350|0||||9zdd0x60de616263a7a864a2
137|Porygon|0|65.60.70.85.75.40|40|233.40|20|30000|968|0.3|200|0||||69dfc97568dg76
138|Omanyte|12.2|35.40.100.90.55.35|20|139.80|40|20000|248|0.2|200|0||||7d1k1edhdidjcmdk7h
139|Omastar|12.2|70.60.125.115.70.55|80||100|37500|3848|1.2|350|0|12|||dldmdndh7fdodp1idkdq1zdr
140|Kabuto|12.2|30.80.90.55.45.55|20|141.80|40|20000|248|0.2|200|0||||81am829w1m9i1u9p1q
141|Kabutops|12.2|60.115.105.65.70.80|80||100|37500|3848|1.2|350|0|12|||9v9q9m9r1mds9s9t1wdt9u1q
142|Aerodactyl|12.9|80.105.65.60.75.130|100||100|9409|6008|0.1|500|0||3142||9vdudvdw9xdx3234dydt9u3c
143|Snorlax|0|160.110.65.65.110.30|100||100|100000|6008|1.2|350|0||||653m4366386733dz3b3x3y3k
144|Articuno|5.9|90.85.100.95.125.85|150||100|12000|6008|0.1|500|1||||e0e1cse2172he3e4ao18e5cxal
145|Zapdos|4.9|90.90.85.125.90.100|150||100|12000|6008|0.1|500|1||||4de1dc4g172hbpe618ahe74we8
146|Moltres|1.9|90.100.90.125.85.90|150||100|12000|6008|0.1|500|1||||0qe1e90y172h0u0v180w14e7ea
147|Dratini|14|41.64.45.50.50.50|30|148.60|20|15000|548|0.3|200|0||||ebecedeeefegeh
148|Dragonair|14|61.84.65.70.70.70|80|149.100|40|32500|3848|1.3|350|0||||eiejekel1oemeneoep
149|Dragonite|14.9|91.134.95.100.100.80|100||100|62500|6008|2.3|500|0||3149||eiejedel31eqegerehesep3c
150|Mewtwo|10|106.110.90.154.90.130|150||100|12000|6008|0.1|500|1||3150,9150||8e88898g8m8aeteu8d8p8kev8r
151|Mew|10|100.100.100.100.100.100|150||100|12000|6008|0.1|500|1||||8e8889ewbga9ex8oaa8p8keyez
152|Chikorita|3|45.49.65.49.65.45|20|153.40|20|3000|248|0.3|200|0||||0099960d04f006
153|Bayleef|3|60.62.80.63.80.60|40|154.80|40|8000|968|1.3|350|0||||9899099a0b0c0df1f2069b
154|Meganium|3|80.82.100.83.100.80|80||100|18000|3848|2.3|500|0||3154||0h0i96f3f4f5976lf60n0o9b0g
155|Cyndaquil|1|39.52.43.60.50.65|20|156.40|20|3000|248|0.3|200|0||||0q150s0t0u0v13
156|Quilava|1|58.64.58.80.65.80|40|157.80,6157.100|40|8000|968|1.3|350|0||||0q0r0x0y0z1011120v1314
157|Typhlosion|1|78.84.78.109.85.100|80||100|18000|3848|2.3|500|0||||5w155x0y110t0u130w191af714
158|Totodile|2|50.65.64.44.48.43|20|159.40|20|3000|248|0.3|200|0||||81am82f81u1h1w
159|Croconaw|2|65.80.80.59.63.58|40|160.80|40|8000|968|1.3|350|0||||1j1d82831m381n1f1u1w1q
160|Feraligatr|2|85.105.100.79.83.78|80||100|18000|3848|2.3|500|0||3160||f9fa82d9fb1f1ubk1w86fc1qbl
161|Sentret|0|35.46.34.35.45.20|10|162.40|40|250|68|0.2|200|0||||fd3m3n3o38fe333i3k
162|Furret|0|85.76.64.45.55.90|40||100|3000|968|1.2|350|0|0|||3s3mfffgfhfe3r3i3w3x3y3k
163|Hoothoot|0.9|60.30.30.36.56.50|20|164.60|40|1500|248|0.2|200|0||||fifj3ffk1oflfm761b
164|Noctowl|0.9|100.50.50.86.96.70|60||100|11500|2168|1.2|350|0|9|||fifj3f5j172hfm186ffn1bca
165|Ledyba|11.9|40.20.30.40.80.55|10|166.40|40|250|68|0.2|200|0||||27fo293g2bfpfq182f
166|Ledian|11.9|55.35.50.55.110.85|40||100|3000|968|1.2|350|0|11|||272g292a2b2h2d2e182i2f1b
167|Spinarak|11.7|40.60.40.40.40.30|10|168.40|40|250|68|0.2|200|0||||2r282k2o2l2c2t492w
168|Ariados|11.7|70.90.70.60.70.40|40||100|3000|968|1.2|350|0|11|||2r282k2o2l2c2q262u2vcp4c
169|Crobat|7.9|85.90.80.70.80.130|80||100|29000|3848|2.3|500|0||||2y2z36372l3932er493j3c2x
170|Chinchou|2.4|75.38.38.56.56.67|10|171.80|40|1000|68|0.2|200|0||||7d1k7e1lcf4q1gah7h
171|Lanturn|2.4|125.58.58.76.76.67|80||100|11000|3848|1.2|350|0|2|||1c1k1e4gcfch1p1iah1x1z4l
172|Pichu|4|20.40.15.35.35.60|20|25.60|20|3000|248|0.3|200|0||||fr4e4nfsbpft4t
173|Cleffa|17|50.25.28.45.55.15|20|35.40|20|3000|248|0.3|200|0||||fu5h5i6efvfw5n
174|Igglybuff|0.17|90.30.15.40.20.15|20|39.40|20|3000|248|0.3|200|0||||696a5i7568fxfy
175|Togepi|17|35.20.65.40.65.20|1|176.80|20|15000|8|0.3|200|0||||5p5h5i6efvfw5n
176|Togetic|17.9|55.40.85.80.105.40|80|468.100|40|25000|3848|1.3|350|0||||5ge15i5j175l5m5n5o
177|Natu|10.9|40.50.45.70.45.70|30|178.80|40|3000|548|0.2|200|0||||8e88893g8hfz8b188k
178|Xatu|10.9|65.75.70.95.70.95|80||100|13000|3848|1.2|350|0|10|||8e888fg0178i8j8d188q1b8k
179|Mareep|4|55.40.40.65.45.35|20|180.40|20|3000|248|0.3|200|0||||ad4edc4hbpg14s
180|Flaaffy|4|70.55.55.80.60.45|40|181.80|40|8000|968|1.3|350|0||||4d4e4f4g4h4i4jah4l
181|Ampharos|4|90.75.85.115.90.55|80||100|18000|3848|2.3|500|0||3181||4d4eaeg24h4qbp4sah4ubq4w
182|Bellossom|3|75.80.95.90.100.50|50||100|12000|1508|2.3|500|0|3|||9899g30k6nf104g46q0ng56t
183|Marill|2.17|70.20.50.20.50.40|20|184.80|40|3000|248|1.3|350|0||||5g1k1e1l5k1f1p1i1q
184|Azumarill|2.17|100.50.80.60.80.50|60||100|13000|2168|2.3|500|0|2|||1c1k5i1lcf7i1p5n1i1x7h5o
185|Sudowoodo|12|70.100.115.30.65.30|100||100|60000|6008|1.2|350|0|12|||9vg69m9w9xg79sg89tdt9ug9
186|Politoed|2|90.75.75.90.100.70|70||100|13000|2948|2.3|500|0|2|||1c1k1e1lcf7i1p1i1v1x7h1z
187|Hoppip|3.9|35.35.40.35.55.50|1|188.30|20|80|8|0.3|200|0||||ga0ig31797gb6l
188|Skiploom|3.9|55.45.50.45.65.80|30|189.50|40|2250|548|1.3|350|0||||98e1099a17f1f2069b
189|Jumpluff|3.9|75.55.70.55.95.110|50||100|12000|1508|2.3|500|0|3|||986j099a0dgc32186q0n9b1b
190|Aipom|0|55.70.55.40.55.85|40|424.100|40|8000|968|0.2|200|0||||653m4366386733dz3y
191|Sunkern|3|30.30.30.30.30.30|1|192.30|40|80|8|0.2|200|0||||980i969a0df104066t
192|Sunflora|3|75.75.55.105.85.30|30||100|5000|548|1.2|350|0|3|||0h6j020k0dgc0f6l060ng50g
193|Yanma|11.9|65.65.45.75.45.95|50|469.100|40|9000|1508|0.2|200|0||||gdge6w3g2bfpfq182f
194|Wooper|2.8|55.45.45.25.25.15|20|195.60|40|2000|248|0.2|200|0||||811d821r51aq1u541q
195|Quagsire|2.8|95.85.85.65.65.35|60||100|12000|2168|1.2|350|0|2|||1j1d82501m1t1ub91w861q5a
196|Espeon|10|65.65.60.130.95.110|60||100|25000|2168|1.2|350|0||||8e88gf8g8m8aet8d8p8q8k8r
197|Umbreon|15|95.65.110.60.130.65|60||100|25000|2168|1.2|350|0||||ggghgigjgkglgmgngogpgqgr
198|Murkrow|15.9|60.85.42.85.42.91|50|430.100|40|10000|1508|0.2|200|0||||gsgt36gugvglgw34gx
199|Slowking|2.10|95.75.80.100.110.30|100||100|55000|6008|1.2|350|0|2|||1c1k8f1lgychgz8d1i1x1z8k
200|Misdreavus|13|60.60.60.85.85.85|100|429.100|40|100000|6008|0.2|200|0||||auh0h1b6b1h2h3ayh4
201|Unown|10|48.72.48.72.48.48|10||100|2363|68|0.1|500|0|10|||8e888fbfbgbh8j8daabi8kbj
202|Wobbuffet|10|190.33.58.33.58.33|100||100|100000|6008|1.2|350|0|10|||8e8889bfbgbhex8daabi8kez
203|Girafarig|0.10|70.80.65.90.65.85|80|981.100|40|60000|3848|0.2|200|0||||657843661o758jaa6h
204|Pineco|11|50.65.90.35.35.15|10|205.80|40|300|68|0.2|200|0||||2r28h52o2p2324262w
205|Forretress|11.16|75.90.140.60.60.40|80||100|10000|3848|1.2|350|0|11|||2r28h62o2p2c2t26h72vh8cp
206|Dunsparce|0|100.70.70.65.65.45|30|982.100|40|3000|548|0.2|200|0||||696ah93od2ha3r763y
207|Gligar|8.9|65.75.105.35.65.85|40|472.100|40|8000|968|0.2|200|0||||704y4z50hbhcc73455
208|Steelix|16.8|75.85.200.55.65.30|100||100|55000|6008|1.2|350|0||3208||704y4z50hd52c754h759he55
209|Snubbull|17|60.80.50.40.40.30|30|210.80|40|2500|548|0.2|200|0||||hfhghhhi5khjhkhlhm
210|Granbull|17|90.120.75.60.60.45|80||100|12500|3848|1.2|350|0|17|||hnhohphq5khrhkhshlhthuhm
211|Qwilfish|2.7|65.95.85.55.55.85|50||100|10000|1508|0.1|500|0|2|||81am82471maq1u491w861q2x
212|Scizor|11.16|70.130.100.55.80.65|100||100|110000|6008|1.2|350|0||3212||hv28hwhx2shyhz26h72vhe2w
213|Shuckle|11.12|20.10.230.10.230.5|40||100|3500|968|0.1|500|0||||27286wi02p2c9s26dk2i9u2f
214|Heracross|11.6|80.125.75.40.95.85|100||100|60000|6008|0.1|500|0||3214||2r28h5hx7m232q7pi12v2w7w
215|Sneasel|15.5|55.95.55.35.75.115|50|461.100|40|10000|1508|0.2|200|0||||gsi2i3e2i4i5gmaogq
216|Teddiursa|0|60.80.50.50.50.40|30|217.100|20|40000|548|0.3|200|0||||i6i73ni8d3333b
217|Ursaring|0|90.130.75.75.75.55|100|901.100,8901.100|40|75000|6008|1.3|350|0||||i9iaibi7ic66i83i3b3y3k
218|Slugma|1|40.40.40.70.40.20|10|219.80|40|1000|68|0.2|200|0||||5w15160y100t0u1314
219|Magcargo|1.12|60.50.120.90.80.30|100||100|9409|6008|1.2|350|0|1|||0q0r0sdh11120v13dk1914dr
220|Swinub|5.8|50.50.40.30.30.50|10|221.80|20|1000|68|0.3|200|0||||e0idie9nif53ao
221|Piloswine|5.8|100.100.80.60.60.50|80|473.100|40|11000|3848|1.3|350|0||||igidcsihiib8c8aoap
222|Corsola|2.12|65.55.95.65.95.35|50||100|9000|1508|0.1|500|0|2|||7d1kij1l7f7g1g1idk1xik7h
223|Remoraid|2|35.65.35.65.35.65|10|224.70|40|200|68|0.2|200|0||||il1k1e1l1maq1u1w7h
224|Octillery|2|75.105.75.105.75.45|70||100|10000|2948|1.2|350|0|2|||1j1k1e1l1m1f1p1i1w861q1z
225|Delibird|5.9|45.55.45.65.45.75|40||100|10000|968|0.1|500|0|5|||cqcrcsct17imin18iocwe51b
226|Mantine|2.9|85.40.70.80.140.70|100||100|60000|6008|1.2|350|0|2|||il1k1e1l7fchfm181i1x1z1b
227|Skarmory|16.9|65.80.140.40.70.70|100||100|60000|6008|0.1|500|0||3227||ipiqirisajitiu34h7ivhe3c
228|Houndour|15.1|45.60.30.80.50.65|20|229.100|40|3500|248|0.2|200|0||||gggtgiiw10glgw13gx
229|Houndoom|15.1|75.90.50.110.80.95|100||100|13500|6008|1.2|350|0||3229||ixiygiiz10j0gwgn0wj1gx14
230|Kingdra|2.14|75.95.95.95.95.85|100||100|30000|6008|2.3|500|0||||9h9e7ej21maq1uj31ij41qj5
231|Phanpy|8|90.60.60.40.40.40|20|232.80|40|3000|248|0.2|200|0||||4x4y4z505152535455
232|Donphan|8|90.120.120.60.60.50|80||100|13000|3848|1.2|350|0|8|||4xc5577251525354b95955j6
233|Porygon2|0|85.80.90.105.95.60|80|474.100|40|60000|3848|1.3|350|0||||6578c95j1o75686fca
234|Stantler|0|73.95.62.85.65.85|50|899.100|40|10000|1508|0.2|200|0||||696ah97ad23q3r763y
235|Smeargle|0|55.20.35.20.45.75|30||100|4569|548|0.1|500|0|0|||3sdb3nj71o75683i6f6g3y6h
236|Tyrogue|6|35.35.35.35.35.35|30|237.60,106.60,107.60|40|75000|548|0.2|200|0||||j88t7r8zj9jabx92jb
237|Hitmontop|6|50.95.95.35.110.70|60||100|32750|2168|1.2|350|0|6|||8x8t7l857m7tbx927p957v7w
238|Smoochum|5.10|45.30.15.85.65.65|30|124.100|40|20000|548|0.2|200|0||||cqcrcsctjcfzan8dcx
239|Elekid|4|45.63.37.65.55.95|30|125.100|20|20000|548|0.3|200|0||||fr4eaejdbpjeah
240|Magby|1|45.75.37.70.55.83|30|126.100|20|20000|548|0.3|200|0||||jf15jg800ujh63
241|Miltank|0|95.80.105.40.70.100|80||100|60000|3848|0.1|500|0|0|||3sc0ji7ad23qjj3i3w3x3y3k
242|Blissey|0|255.10.10.75.135.55|100||100|70000|6008|2.3|500|0||||jk78h9c1jljmjn6fjo6gjp6h
243|Raikou|4|90.85.75.115.100.115|200||100|14261|19342|0.1|500|1||||4d4eae4g4h4qbpg1jqahbqe8jr
244|Entei|1|115.115.85.90.75.100|200||100|14261|19342|0.1|500|1||||a3dd0x60de61a1a663a764jsjt
245|Suicune|2|100.75.115.90.115.85|200||100|14261|19342|0.1|500|1||||1c1k1ed67f7g1ggz1i1y7h1zju
246|Larvitar|12.8|50.64.50.45.50.41|30|247.60|20|15000|548|0.3|200|0||||9k9l9m529o539p
247|Pupitar|12.8|70.84.70.65.70.51|60|248.100|40|32500|2168|1.3|350|0||||9v9q9m9r51b89s9t9u
248|Tyranitar|12.15|100.134.110.95.100.61|100||100|62500|6008|2.3|500|0||3248||9vdudvjv9xg7jwjxdydt9ugq
249|Lugia|10.9|106.90.130.90.154.110|200||100|14261|19342|0.1|500|1||||2y8836is8h8i32jyak8p3ceve7
250|Ho-oh|1.9|106.130.90.110.154.90|200||100|14261|19342|0.1|500|1||||a32z0x7x403962a634jz64jsal
251|Celebi|10.3|100.100.100.100.100.100|200||100|14261|19342|0.1|500|1||||8e99k08gk1f1eteuaa06k2be6t
252|Treecko|3|40.45.35.65.55.70|20|253.40|20|3696|248|0.3|200|0||||6i6j020d040fk3
253|Grovyle|3|50.65.45.85.65.95|40|254.100|40|7992|968|1.3|200|0||||0h0i090a0b0c0dbr0f060g
254|Sceptile|3|70.85.65.105.85.120|80||100|26166|3848|2.3|500|0||3254||0hk402f30d0l046l060n0og50g
255|Torchic|1|45.60.40.70.50.45|20|256.40|20|3696|248|0.3|200|0||||0q150s100ujh13
256|Combusken|1.6|60.85.60.85.60.55|40|257.100|40|7992|968|1.3|200|0||||0q8t0x8z900z1112a61314
257|Blaziken|1.6|80.120.70.110.70.80|80||100|26166|3848|2.3|500|0||3257||0qdd5zk5k6120u0wk7a8k8f77v
258|Mudkip|2|50.70.50.50.50.40|20|259.40|20|3696|248|0.3|200|0||||811d821m1u1h1w
259|Marshtomp|2.8|70.85.70.60.70.50|40|260.100|40|7992|968|1.3|200|0||||1j3m57831m381nb81u1w1q
260|Swampert|2.8|100.110.90.85.90.60|80||100|26166|3848|2.3|500|0||3260||84k9711rfb1f1u541wka86551q
261|Poochyena|15|35.55.35.30.30.35|30|262.100|40|23811|548|0.2|200|0||||gsghkbgugvkcgmgogq
262|Mightyena|15|70.90.70.60.60.70|100||100|23811|6008|1.2|500|0|15|||gsghi3kdkekfkgkhgogpgqki
263|Zigzagoon|0|38.30.41.30.41.60|500|264.40|20|24712|60804|0.3|200|0||||cbc0ji75683376
264|Linoone|0|78.70.61.50.61.100|650|862.100|40|28925|84404|1.3|200|0|0|||fdc03t66cdkj3r3ikk3xd53y
265|Wurmple|11|45.45.35.20.30.20|500|266.40,268.40|20|24712|60804|0.3|200|0||||kl216rkm2t2526
266|Silcoon|11|50.35.55.25.25.15|650|267.100|40|28925|84404|1.3|200|0||||2r282k2o2p2c2q26cp
267|Beautifly|11.9|60.70.50.100.50.65|850||100|33976|118030|2.3|500|0|11|||27fo293g2bkn2d2e182i2f1b
268|Cascoon|11|50.35.55.25.25.15|500|269.100|40|24712|60804|1.3|200|0||||2r282k2o2p2c2q26cp
269|Dustox|11.7|60.50.70.50.90.65|700||100|30240|92596|2.3|500|0|11|||2r28292ako2c2q260m2i2f2x
270|Lotad|2.3|40.30.30.40.50.30|20|271.40|20|4620|248|0.3|200|0||||6i0i9f0d04gz6l
271|Lombre|2.3|60.50.50.60.70.50|50|272.100|40|23811|1508|1.3|200|0||||1j991e9a1m1f1p1i1q
272|Ludicolo|2.3|80.70.70.90.100.70|100||100|23811|6008|2.3|500|0|2|||1c1k1e0acfch1p1i061x1z0g
273|Seedot|3|40.40.50.30.30.30|10|274.40|20|1848|68|0.3|200|0||||kpkqg3kr97f06q
274|Nuzleaf|3.15|70.70.40.60.40.60|30|275.100|40|7992|548|1.3|200|0||||989909kdkef1f2069b
275|Shiftry|3.15|90.100.60.90.60.80|80||100|26166|3848|2.3|500|0|3|||986j099aks6o04gnf69d9bkt
276|Taillow|0.9|40.55.30.30.30.85|30|277.100|40|9306|548|0.2|200|0||||352z363738443a3i3c
277|Swellow|0.9|60.85.60.75.50.125|80||100|23811|3848|1.2|500|0|9|||2ye13637172h68346f3j3c6h
278|Wingull|2.9|40.30.30.55.30.85|30|279.100|40|9306|548|0.2|200|0||||fifj3f1l172hfm1i1b
279|Pelipper|2.9|60.50.100.95.70.65|80||100|26166|3848|1.2|500|0|2|||1c1k1e1l17ch1p181i1x1z1b
280|Ralts|10.17|28.25.25.45.35.40|30|281.40|20|5544|548|0.3|200|0||||8788895l8bfx8d
281|Kirlia|10.17|38.35.35.65.55.50|60|282.100,475.100|40|26166|2168|1.3|200|0||||5g885i8g8h8i8j8d8k
282|Gardevoir|10.17|68.65.65.125.115.80|100||100|26166|6008|2.3|500|0||3282||8e88898g8hkufv5n8d8q8k5o
283|Surskit|11.2|40.30.32.50.52.65|500|284.100|40|24712|60804|0.2|200|0||||7d1k7e1l2b7g1g2e7h
284|Masquerain|11.9|70.60.62.100.82.80|700||100|30240|92596|1.2|500|0|11|||27fo296x17kn2d2e182i2f1b
285|Shroomish|3|60.40.60.40.60.35|500|286.100|40|24712|60804|0.2|200|0||||986j099a0df10f6q0g
286|Breloom|3.6|60.130.80.60.60.70|700||100|30240|92596|1.2|500|0|3|||9899099a0b91f292kv9d9b7w
287|Slakoth|0|60.60.60.35.35.30|40|288.40|20|5544|968|0.3|200|0||||kwkxkyd23r333i
288|Vigoroth|0|80.80.80.55.55.90|60|289.100|40|23811|2168|1.3|200|0||||653m43663867333b3k
289|Slaking|0|150.160.100.95.65.100|600||100|27569|76368|2.3|500|0||||3si7kz66d23q3rkkl03x3y3k
290|Nincada|11.8|31.45.90.30.30.40|500|291.100,292.100|40|24712|60804|0.2|200|0||||2r282k722p2c2t542w
291|Ninjask|11.9|61.90.45.50.50.160|700||100|30240|92596|1.2|500|0|11|||2r282k2o2p442q26ak2vcpal
292|Shedinja|11.13|35.90.45.30.30.40|500||100|24712|60804|1.2|500|0|11|||2r28l1l22o2sl3l426l5l6l72wl8
293|Whismur|0|64.51.23.51.23.28|20|294.40|20|4620|248|0.3|200|0||||l9783nla68lb3i
294|Loudred|0|84.71.43.71.43.48|50|295.100|40|26166|1508|1.3|200|0||||653m43661o67683b3k
295|Exploud|0|104.91.63.91.73.68|100||100|26166|6008|2.3|500|0|0|||653m43661olc686f3b6gca3k
296|Makuhita|6|72.60.30.20.30.25|40|297.100|40|26166|968|0.2|200|0||||8x8t7lld7mbyle7p7v
297|Hariyama|6|144.120.60.40.60.50|700||100|30240|92596|1.2|500|0|6|||8x8t7lld7mbylf7pk7957v7w
298|Azurill|0.17|50.20.40.20.40.20|500|183.20|20|7712|60804|0.3|200|0||||cb785id268lg76
299|Nosepass|12|30.45.135.45.90.30|500|476.100|40|24712|60804|0.2|200|0||||9vlh9m9w9xliljlk9u
300|Skitty|0|50.45.45.35.35.50|500|301.100|40|24712|60804|0.2|200|0||||3l743n66d23q333i3k
301|Delcatty|0|70.65.65.55.55.90|700||100|30240|92596|1.2|500|0|0|||3l743n66d2ll333idzd4d53k
302|Sableye|15.13|50.75.75.65.65.50|60||100|26166|2168|0.1|500|0||3302||lmazlnlolplql3lrgolsgql8
303|Mawile|16.17|50.85.85.55.55.50|80||100|26166|3848|0.1|500|0||3303||hnhohpltlulvhkh7hlhthehm
304|Aron|16.12|50.70.100.40.40.30|30|305.40|20|5544|548|0.3|200|0||||lwlxly9xlz9sm0
305|Lairon|16.12|60.90.140.50.50.40|60|306.100|40|26166|2168|1.3|200|0||||659qh6m1ajit9sh7h8
306|Aggron|16.12|70.110.180.60.60.50|100||100|26166|6008|2.3|500|0||3306||lwm2lym39xitm4h79tivhe9u
307|Meditite|6.10|30.40.55.40.55.60|30|308.100|40|9306|548|0.2|200|0||||8xm5m6ldk68i8waajb
308|Medicham|6.10|60.60.75.60.75.80|80||100|26166|3848|1.2|500|0||3308||7jm7m8ldabja8w928dm9bejb
309|Electrike|4|40.45.40.65.40.65|30|310.100|40|9306|548|0.2|200|0||||4d4eae4gbm4q4jah4w
310|Manectric|4|70.75.60.105.60.105|80||100|26166|3848|1.2|500|0||3310||4d4eaebo4h4qbp4sah4ubq4w
311|Plusle|4|60.50.40.85.75.95|550||100|26166|68497|0.1|500|0|4|||4dmaaemb4h4qftjqah4ubq4w
312|Minun|4|60.40.50.75.85.95|550||100|26166|68497|0.1|500|0|4|||4d4e4f4g4h4i4j4sah4u4l4w
313|Volbeat|11|65.73.75.47.85.85|550||100|26166|68497|0.1|500|0|11|||2r282k2o2p232426cz2v2wd0
314|Illumise|11|65.47.75.73.85.85|550||100|26166|68497|0.1|500|0|11|||272g292a2bkn2dmc2e2i2fmd
315|Roselia|3.7|50.60.45.100.80.65|650|407.100|40|28925|84404|1.3|200|0||||0h0i096m0d0e0f060g
316|Gulpin|7|70.43.53.43.53.40|500|317.100|40|24712|60804|0.2|200|0||||070846c32l0eme0m2x
317|Swalot|7|100.73.83.73.83.55|700||100|30240|92596|1.2|500|0|7|||5e0846c3ko0eme0m2u4b4c0p
318|Carvanha|2.15|45.90.20.65.20.65|500|319.100|40|24712|60804|0.2|200|0||||81ammf83keaq1ugo1q
319|Sharpedo|2.15|70.120.40.95.40.95|700||100|30240|92596|1.2|500|0||3319||84ammfd9lp1fatgo1w861qgq
320|Wailmer|2|130.70.35.70.35.60|500|321.100|40|24712|60804|0.2|200|0||||9h1kck1l1m1f1u1w7h
321|Wailord|2|170.90.45.90.45.60|700||100|30240|92596|1.2|500|0|2|||1j1k1e1l1m1f1p1i1w861q1z
322|Numel|1.8|60.60.40.65.45.35|30|323.100|40|9306|548|0.2|200|0||||9z150s50800tjh5414
323|Camerupt|1.8|70.100.70.105.75.40|80||100|26166|3848|1.2|500|0||3323||5w1557mg10mh62540w195514
324|Torkoal|1|70.85.140.85.70.20|100||100|26166|6008|0.1|500|0|1|||0q0r0x601112a61363a86414
325|Spoink|10|60.25.35.70.80.60|20|326.100|40|9306|248|0.2|200|0||||8e88898g8h8i8b8d8k
326|Grumpig|10|80.45.65.90.110.80|80||100|26166|3848|1.2|500|0|10|||8e888f8g8h8i8j8d8p8qmi8k
327|Spinda|0|60.60.60.60.60.60|500||100|24712|60804|0.1|500|0|0|||3lc0c9c1d2ll683i6f6g3y6h
328|Trapinch|8|45.100.45.45.45.10|20|329.40|20|4620|248|0.3|200|0||||704ymj52c75354
329|Vibrava|8.14|50.70.50.50.50.70|50|330.100|40|26166|1508|1.3|200|0||||703mek5051b8efb95a
330|Flygon|8.14|80.100.80.80.80.100|100||100|26166|6008|2.3|500|0||||70mk5750mlb8c8j3b9esep5a
331|Cacnea|3|50.85.40.85.40.35|500|332.100|40|24712|60804|0.2|200|0||||986jg30k6nf1046q0g
332|Cacturne|3.15|70.115.60.115.60.55|100||100|26166|6008|1.2|500|0|3|||98kq099aksbr04jxg40ngq0g
333|Swablu|0.9|45.40.60.40.75.50|40|334.100|40|9306|968|0.2|200|0||||2y2zmm3g1o39fm3i1b
334|Altaria|14.9|75.70.90.70.105.80|80||100|23811|3848|1.2|500|0||3334||2y2z3fmnmomp3a34eoj4ep1b
335|Zangoose|0|73.115.60.60.60.90|100||100|23811|6008|0.1|500|0|0|||mqkxmr3ocd3q333idz3x3y3k
336|Seviper|7|73.100.60.100.60.65|100||100|26166|6008|0.1|500|0|7|||ms08466m030eme0m2u4b4c0p
337|Lunatone|12.10|90.55.65.95.85.70|550||100|26166|68497|0.1|500|0|12|||dlmtdndhmu8idp8ddkdq8kdr
338|Solrock|12.10|90.95.85.55.65.70|550||100|26166|68497|0.1|500|0|12|||9v9q9mew9xg79saa9tdt9ubj
339|Barboach|2.8|50.48.43.46.41.60|500|340.100|40|24712|60804|0.2|200|0||||7d1k7e1r51aq1umv1q
340|Whiscash|2.8|110.78.73.76.71.60|700||100|30240|92596|1.2|500|0|2|||7d1k1e501m1t1ub91i1x7h5a
341|Corphish|2|43.80.65.50.35.35|30|342.100|40|9306|548|0.2|200|0||||811d821r1n1t1h1w1q
342|Crawdaunt|2.15|63.120.85.90.55.55|80||100|26166|3848|1.2|500|0|2|||1j1di3831m1f1hgo1w861qki
343|Baltoy|8.10|40.40.55.40.70.55|30|344.100|40|9306|548|0.2|200|0||||mw4ymx8g5152myaamz
344|Claydol|8.10|60.70.105.70.120.75|80||100|26166|3848|1.2|500|0|8|||70n08f5051n1c88db9n25a8k
345|Lileep|12.3|66.41.77.61.87.23|500|346.100|40|24712|60804|0.2|200|0||||0h0i02dh0dbr04dk0g
346|Cradily|12.3|86.81.97.81.107.43|700||100|30240|92596|1.2|500|0|12|||9vn3ijdh9xgc9s069tdqik9b
347|Anorith|12.11|45.95.50.40.50.75|500|348.100|40|24712|60804|0.2|200|0||||9vn4c69w9xhy9s269u
348|Armaldo|12.11|75.125.100.70.80.45|700||100|30240|92596|1.2|500|0|12|||9v9qc69r9x2c9s269tdt9ucp
349|Feebas|2|20.15.20.10.55.80|20|350.100|40|500|248|0.2|200|0||||811d821r1maq1u1w1q
350|Milotic|2|95.60.79.100.125.81|600||100|27569|76368|1.2|350|0||||7d9e1e1l7f7g1g1in51y1zn6
351|Castform|0|70.70.70.70.70.70|550||100|26166|68497|0.1|500|0|0|||653m43n71o67686f3b6gca3k
352|Kecleon|0|60.90.70.60.120.40|550||100|26166|68497|0.1|500|0|0|||653m4366386733dz3b3x3y3k
353|Shuppet|13|44.75.35.63.33.45|500|354.100|40|9306|60804|0.2|200|0||||lmazn8n9nalql3l5l8
354|Banette|13|64.115.65.83.63.65|80||100|23811|3848|1.2|500|0||3354||nbazn8n9nalql3lrl5lsncl8
355|Duskull|13|20.40.90.30.90.25|40|356.40|20|5655|968|0.3|200|0||||lmazn8nal3ndl5
356|Dusclops|13|40.70.130.60.130.25|100|477.100|40|23811|6008|1.3|200|0||||nbazawb0b1lql3l5ne
357|Tropius|3.9|99.68.83.72.87.51|100||100|23811|6008|0.1|500|0|3|||nfkqg3ng17kr04186q0n1b6t
358|Chimecho|10|75.50.80.95.90.65|700||100|30240|92596|1.2|500|0||3358||8e888f8g8h8i8j8d8p8qmi8k
359|Absol|15|65.130.60.75.60.75|100||100|23811|6008|0.1|500|0||3359,9359||gsnhi3nilpnjgmkhgogpgqki
360|Wynaut|10|95.23.48.23.48.23|500|202.100|40|24712|60804|0.2|200|0||||nk888lnlnmbhbdaa8k
361|Snorunt|5|50.50.50.50.50.50|30|362.100,478.100|40|9306|548|0.2|200|0||||cqidcsnnnonpe3aocx
362|Glalie|5|80.80.80.80.80.80|80||100|26166|3848|1.2|500|0||3362||cqidcsnnnqasnrcvaonsapcx
363|Spheal|2.5|70.40.50.55.50.25|30|364.40|20|5544|548|0.3|200|0||||cqcrcs7gntgzcv
364|Sealeo|2.5|90.60.70.75.70.45|60|365.100|40|26166|2168|1.3|200|0||||1cnu1e1l1mchan1i1z
365|Walrein|2.5|110.80.90.95.90.65|100||100|26166|6008|2.3|500|0||||7d1k1e1l7fim1gcv1i1x7he5
366|Clamperl|2|35.64.85.74.55.32|500|367.100,368.100|40|24712|60804|0.2|200|0||||9h1k1e1l7fnv1g1i7h
367|Huntail|2|55.104.105.94.75.52|700||100|30240|92596|1.2|500|0|2|||1j1k1e1l1m1f1p1i1w861q1z
368|Gorebyss|2|55.84.105.114.75.52|550||100|26166|68497|1.2|500|0|2|||1c1k1e1l7fch1p1i1v1x1znw
369|Relicanth|2.12|100.90.130.45.65.55|550||100|26166|68497|0.1|500|0|2|||841d82839x1f1u9t1w869u1q
370|Luvdisc|2|43.30.55.40.65.97|500||100|24712|60804|0.1|500|0|2|||1c1k1e1l7fch1p1i1v1x1znw
371|Bagon|14|45.75.60.40.30.50|40|372.40|20|5544|968|0.3|200|0||||ebecnxeqefegeh
372|Shelgon|14|65.95.100.60.50.50|60|373.100|40|26166|2168|1.3|200|0||||eiejekel38eqefj3ep
373|Salamence|14.9|95.135.80.110.80.100|600||100|27569|76368|2.3|500|0||3373||eiejnxj2nyeqeg34ehesep3c
374|Beldum|16.10|40.55.80.35.60.30|20|375.40|20|8316|248|0.3|200|0||||nziqo0o1o2o3h7
375|Metang|16.10|60.75.100.55.80.50|80|376.100|40|26166|3848|1.3|200|0||||65iq8fm1ajit8jh7h8
376|Metagross|16.10|80.135.130.95.90.70|600||100|27569|76368|2.3|500|0||3376||o4o5o6m1bga9o7h7aabihebe
377|Regirock|12|80.100.200.50.100.50|500||100|24712|60804|0.1|500|1||||9kn4c69w9r9x9o9s9t9y9uo8o9
378|Regice|5|80.50.100.100.200.50|500||100|24712|60804|0.1|500|1||||oanucsobjcimntocodioe5oeof
379|Registeel|16|80.75.150.75.150.50|500||100|24712|60804|0.1|500|1||||iqh6ogaiajafo2ohh7oiojokol
380|Latias|14.10|80.80.90.110.130.110|500||100|24712|60804|0.1|500|1||3380||om88onmn8hem8jeneo8dj58roo
381|Latios|14.10|80.90.80.130.110.110|500||100|24712|60804|0.1|500|1||3381||om88onmn8hem8jeneo8dj58roo
382|Kyogre|2|100.100.90.150.140.90|500||100|24712|60804|0.1|500|1||3382||1c1k1ed67fnv1ggz1i1y7h1zju
383|Groudon|8|100.150.140.100.90.90|500||100|24712|60804|0.1|500|1||3383||4x7057505152c75354b9op5aoq
384|Rayquaza|14.9|105.150.90.150.90.95|500||100|24712|60804|0.1|500|1||3384||ei2zekmn1739oroseoakotepe7
385|Jirachi|16.10|100.100.100.100.100.100|650||100|28925|84404|0.1|500|1||||8eiqirai8m8io2hzh78pheokbe
386|Deoxys|10|50.150.50.150.50.150|650||100|28925|84404|0.1|500|1||||8e88o0bbbg8j8b8o8daa8kezou
387|Turtwig|3|55.68.64.45.55.31|1000|388.40|20|37456|144617|0.3|200|0||||gakqg3kr97f06q
388|Grotle|3|75.89.85.55.65.36|1500|389.100|40|47773|240068|1.3|350|0||||9899099a0b0ck1f1f2kv9b
389|Torterra|3.8|95.109.105.75.85.56|3000||100|72410|570980|2.3|500|0||||9899g350k1ovf054kv9dow559b
390|Chimchar|1|44.58.44.58.44.61|1000|391.40|20|37456|144617|0.3|200|0||||5w155z800uox63
391|Monferno|1.6|64.78.52.78.52.81|1500|392.100|40|47773|240068|1.3|350|0||||0q8t0x6090oy1112a61314
392|Infernape|1.6|76.104.71.104.71.108|3000||100|72410|570980|2.3|500|0||||9z0r5zk580ozp0137pa819a2jb
393|Piplup|2|53.51.53.61.56.40|1000|394.40|20|37456|144617|0.3|200|0||||9h1k7e7g1ggz1i
394|Prinplup|2|64.66.68.81.76.50|1500|395.100|40|47773|240068|1.3|350|0||||1c1k1e1l1m1n1och1p1i1z
395|Empoleon|2.16|84.86.88.111.101.60|3000||100|72410|570980|2.3|500|0||||9h9e7ed6p17gcm1ioi1x1yoj1z
396|Starly|0.9|40.55.30.30.30.60|1000|397.40|20|37456|144617|0.3|200|0||||2y2z3044323334
397|Staravia|0.9|55.75.50.40.40.80|1500|398.100|40|47773|240068|1.3|350|0||||352z36373839323b3c
398|Staraptor|0.9|85.120.70.50.60.100|3000||100|72410|570980|2.3|500|0||3398||p22z363zp3p432343w3j3c3k
399|Bidoof|0|59.45.40.35.40.31|1000|400.100|40|37456|144617|0.2|200|0||||3ldb3n3o383q333i3k
400|Bibarel|0.2|79.85.60.55.60.71|3000||100|72410|570980|1.2|350|0|0|||3lc03n3o38aq333i1wd41q3k
401|Kricketot|11|37.25.41.25.41.25|1000|402.100|40|37456|144617|0.2|200|0||||2728292o2p23p52e2w
402|Kricketune|11|77.85.51.55.51.65|3000||100|72410|570980|1.2|350|0|11|||2r282k2o2p2c2q26i12v2wcp
403|Shinx|4|45.65.34.40.34.45|1000|404.40|20|37456|144617|0.3|200|0||||frp6p7jd4rje4t
404|Luxio|4|60.85.49.60.49.60|1500|405.100|40|47773|240068|1.3|350|0||||4m4e4np8jdp94r4kpa
405|Luxray|4|80.120.79.95.79.70|3000||100|72410|570980|2.3|500|0||||4mp6p7p8jdp94r4k4tpb4vpa
406|Budew|3.7|40.30.35.50.70.55|1000|315.40|20|37456|144617|0.3|200|0||||0001020304056l
407|Roserade|3.7|60.70.65.125.105.90|3000||100|72410|570980|2.3|500|0||||nf01026m0dbr040m6l0n0g0p
408|Cranidos|12|67.125.40.30.30.58|1000|409.100|40|37456|144617|0.2|200|0||||9vn3c6pcpddsjw9p9u
409|Rampardos|12|97.165.60.65.50.58|3000||100|72410|570980|1.2|350|0|12|||9v9q9m9r9xg79sdy9tdt9upe
410|Shieldon|12.16|30.42.118.42.88.30|60|411.100|40|8000|2168|0.2|200|0||||9vlhijdhpfpg9sh7ik
411|Bastiodon|12.16|60.52.168.47.138.30|100||100|18000|6008|1.2|350|0|12|||phn4ijdhpiafpjh7lkdtheik
412|Burmy|11|40.29.45.29.45.36|1000|413.100,414.100,8413.100,9413.100|40|37456|144617|0.2|200|0||||2728292a2pfp24262f
413|Wormadam|11.3|60.59.85.79.105.36|3000||100|72410|570980|1.2|350|0|11|||gdge6w6xpkfpfqmc6l2i2f0g
414|Mothim|11.9|70.94.50.94.50.66|1250||100|42823|191142|1.2|350|0|11|||2r28292a2s39fq26182i2w1b
415|Combee|11.9|30.30.42.30.42.70|1000|416.100|40|37456|144617|0.2|200|0||||2728292o1723fq342f
416|Vespiquen|11.9|70.80.102.80.102.40|100||100|18000|6008|1.2|350|0|11|||27282k2o17232d26182i2w1b
417|Pachirisu|4|60.45.70.45.90.95|50||100|8000|1508|0.1|500|0|4|||4d4eae4o4hpl4r4tahpb4v4w
418|Buizel|2|55.65.35.60.30.85|1000|419.100|40|37456|144617|0.2|200|0||||9ham9f1l1m9i1u1i1q
419|Floatzel|2|85.105.55.85.50.115|3000||100|72410|570980|1.2|350|0|2|||1j1d82831m1f1ubk1w861qbl
420|Cherubi|3|45.35.45.62.53.35|1000|421.100|40|37456|144617|0.2|200|0||||0h6j020k0dbr046l0g
421|Cherrim|3|70.60.70.87.78.85|3000||100|72410|570980|1.2|350|0|3|||0h6j020k0dbr046lpm0ng50g
422|Shellos|2|76.48.48.57.62.34|1000|423.100|40|37456|144617|0.2|200|0||||7d1k7e1l7f7g1p1v7h
423|Gastrodon|2.8|111.83.68.92.82.39|3000||100|72410|570980|1.2|350|0|2|||1j1k1e1l511tatb91i1x7h5a
424|Ambipom|0|75.100.66.60.66.115|1250||100|42823|191142|1.2|350|0|0|||653m4366386733dz3b3x3y3k
425|Drifloon|13.9|90.50.34.60.44.70|1000|426.100|40|37456|144617|0.2|200|0||||auh0aw3gpnb2h318b3
426|Drifblim|13.9|150.80.44.90.54.80|3000||100|72410|570980|1.2|350|0|13|||lmazpob6napppq18l5ls1bl8
427|Buneary|0|55.66.44.44.56.85|1000|428.100|40|37456|144617|0.2|200|0||||cb3m3n3od23q333i3k
428|Lopunny|0|65.76.84.54.96.105|100||100|18000|6008|1.2|350|0||3428||cb3m3t66cdll333idzd4d53k
429|Mismagius|13|60.60.60.105.105.105|1250||100|42823|191142|1.2|350|0|13|||prb5awb0pnb2axaypsb7ptb3
430|Honchkrow|15.9|100.125.52.105.52.71|1500||100|47773|240068|1.2|350|0||||gspupvkd40kfkg34gogp3cpw
431|Glameow|0|49.55.42.42.37.85|1000|432.100|40|37456|144617|0.2|200|0||||3lc03npx383q333i3k
432|Purugly|0|71.82.64.64.59.112|3000||100|72410|570980|1.2|350|0|0|||3lc03npx383q333idzd4d53k
433|Chingling|10|45.30.50.65.50.45|1000|358.100|40|37456|144617|0.2|200|0||||8e88898g8h8i8b8d8k
434|Stunky|7.15|63.63.47.41.41.74|1000|435.100|40|37456|144617|0.2|200|0||||gsgh46jvlppygm49gq
435|Skuntank|7.15|103.93.67.71.61.84|3000||100|72410|570980|1.2|350|0|7|||2n5f5c472lkfc42ugo4b4cki
436|Bronzor|16.10|57.24.86.24.86.23|1000|437.100|40|37456|144617|0.2|200|0||||8e8889bfpzq0q1oibe
437|Bronzong|16.10|67.89.116.79.116.33|3000||100|72410|570980|1.2|350|0|16|||q2q3h68gajq4q58dh7ivojbe
438|Bonsly|12|50.80.95.10.45.10|1000|185.40|40|37456|144617|0.2|200|0||||9kn49m9w9xq69o9t9u
439|Mime Jr.|10.17|20.25.45.70.90.60|1000|122.80,5122.40|20|37456|144617|0.3|200|0||||8788896e8bfx8d
440|Happiny|0|100.5.5.15.65.30|1000|113.40|20|37456|144617|0.3|200|0||||q778c97568jn6f
441|Chatot|0.9|76.65.45.92.42.91|1250||100|42823|191142|0.1|500|0|9|||fifjc9q8172hfm186fq91b6h
442|Spiritomb|13.15|50.92.108.92.108.35|1250||100|42823|191142|0.1|500|0|13|||nbazawkdb1lqpqgnl5b7ktne
443|Gible|14.8|58.70.45.40.45.42|1000|444.40|20|37456|144617|0.3|200|0||||ebqaek52ef53j3
444|Gabite|14.8|68.90.65.50.55.82|1500|445.100|40|47773|240068|1.3|350|0||||70ejek5038eqefj3ep
445|Garchomp|14.8|108.130.95.80.85.102|3000||100|72410|570980|2.3|500|0||3445,9445||eiejnxj251eqeg54ehes55ep
446|Munchlax|0|135.85.40.40.85.5|1000|143.100|40|37456|144617|0.2|200|0||||3lc0qb66d23q333i3k
447|Riolu|6|40.70.40.35.40.60|30|448.100|40|4000|548|0.2|200|0||||8xm5qcld90qdbz7p7w
448|Lucario|6.16|70.110.70.115.70.90|80||100|18000|3848|1.2|350|0||3448,9448||qem5m8qfk6o17o7poim9oj7w
449|Hippopotas|8|68.72.78.38.42.32|1000|450.100|40|37456|144617|0.2|200|0||||70qg5750515253b955
450|Hippowdon|8|108.112.118.68.72.47|3000||100|72410|570980|1.2|350|0||||70mk575051b8c854b959555a
451|Skorupi|7.11|40.50.90.30.55.65|1000|452.100|40|37456|144617|0.2|200|0||||2n5f2k472l0e2m262x
452|Drapion|7.15|70.90.110.60.75.95|3000||100|72410|570980|1.2|350|0|7|||2n5f5c472lkfc42ugo4b4cki
453|Croagunk|7.6|48.61.40.61.40.50|1000|454.100|40|37456|144617|0.2|200|0||||2n0846477m9gmeqh2x
454|Toxicroak|7.6|83.106.65.86.65.85|3000||100|72410|570980|1.2|350|0|7|||2n5f5c47900e4a922u4b7w4c
455|Carnivine|3|74.100.72.90.72.46|1250||100|42823|191142|0.1|500|0|3|||986j099a0dbr046l6q9d9b0g
456|Finneon|2|49.49.56.49.61.66|1000|457.100|40|37456|144617|0.2|200|0||||9h1k7e1rdi1t1u1w7h
457|Lumineon|2|69.69.76.69.86.91|3000||100|72410|570980|1.2|350|0|2|||1j1k1e1l1m1f1p1i1w861q1z
458|Mantyke|2.9|45.20.50.60.120.50|1000|226.100|40|37456|144617|0.2|200|0||||7d9e1ecn177g1g187h
459|Snover|3.5|60.62.50.62.60.40|1000|460.100|40|37456|144617|0.2|200|0||||e0idcsctqinpin6lqj
460|Abomasnow|3.5|90.92.75.92.85.60|3000||100|72410|570980|1.2|350|0||3460||qkidcsnnqinpaniokvcwqj0g
461|Weavile|15.5|70.120.65.45.85.125|1500||100|47773|240068|1.2|350|0||||qkidqle2lpnpqmqnqonsgqqj
462|Magnezone|4.16|70.70.115.130.90.60|1500||100|47773|240068|2.3|500|0||||4d4edc4g4haf4joiah4uoj4l
463|Lickilicky|0|110.85.95.80.95.50|1500||100|47773|240068|1.2|350|0||||3l78c93o3875683i6fd4d56h
464|Rhyperior|8.12|115.140.130.55.55.40|600||100|27569|76368|2.3|500|0||||70mk57509xb8c8b99t599u5a
465|Tangrowth|3|100.100.125.110.50.50|600||100|27569|76368|1.2|350|0||||98kq090k0bbr046l6q0ng56t
466|Electivire|4|75.123.67.95.85.95|600||100|27569|76368|2.3|500|0||||4mp6qp4ojdqqqrqs4tpb4vpa
467|Magmortar|1|75.95.67.125.95.83|600||100|27569|76368|2.3|500|0||||5w150sqt0z0t0u13qu19f714
468|Togekiss|17.9|85.50.95.120.115.80|1500||100|47773|240068|2.3|500|0||||qvqw5iqx176e5s5n185u1b5o
469|Yanmega|11.9|86.76.86.116.56.95|1500||100|47773|240068|1.2|350|0||||gdge6w3g2bfpfq18qy2i2f1b
470|Leafeon|3|65.110.130.60.65.95|1500||100|47773|240068|1.2|350|0||||9899969a0bf1976qkv9d9b6t
471|Glaceon|5|65.60.110.130.95.65|1500||100|47773|240068|1.2|350|0||||cqcrcsobjcimntqziocwe5cx
472|Gliscor|8.9|75.95.125.45.75.95|100||100|18000|6008|1.2|350|0||||70mk575051b832akb9595aal
473|Mamoswine|5.8|110.130.80.70.60.80|1500||100|47773|240068|2.3|500|0||||qkidieih51ase4aob9nsap5a
474|Porygon-Z|0|85.80.70.135.75.90|1500||100|47773|240068|2.3|500|0||||69dfc9c11or0686fjo6gc26h
475|Gallade|10.6|68.125.65.65.115.80|1500||100|47773|240068|2.3|500|0||3475||r1o5o6r27mr3r47paabibe7w
476|Probopass|12.16|60.55.145.75.150.40|3000||100|72410|570980|1.2|350|0||||dlmtr5dhmuafdpdkoidqojdr
477|Dusknoir|13|45.100.135.65.135.45|600||100|27569|76368|2.3|500|0||||lmazn8n9nalql3lrl5lsncl8
478|Froslass|5.13|70.80.70.80.70.110|1250||100|42823|191142|1.2|350|0||3478||qkidcsnniib2r6lriocwqjb3
479|Rotom|4.13|50.50.77.95.77.91|1250|1479.100,8479.100,9479.100,11479.100,12479.100|40|42823|191142|0.2|200|0|4|||4d4edcb04h4i4jayah4u4lb3
480|Uxie|10|75.75.130.75.130.95|1000||100|37456|144617|0.1|500|1||||8e8889bfbgbhet8oaa8pbeevez
481|Mesprit|10|80.105.105.105.105.80|1000||100|37456|144617|0.1|500|1||||8e8889bfbgbhet8oaa8pbeevez
482|Azelf|10|75.125.70.125.70.115|1000||100|37456|144617|0.1|500|1||||8e8889bfbgbhet8oaa8pbeevez
483|Dialga|16.14|100.120.120.150.100.90|1000|8483.100|40|37456|144617|0.2|200|1||||onr7r8air9emq5raeooiojokj5
484|Palkia|2.14|90.120.100.150.120.100|1000|8484.100|40|37456|144617|0.2|200|1||||1con1e1lr9em1pgzeo1i7hj5ju
485|Heatran|1.16|91.90.106.130.106.77|1000||100|37456|144617|0.1|500|1||3485||0qr7e90yrbafrc0v0woiok14ea
486|Regigigas|0|110.160.110.80.110.100|1000||100|37456|144617|0.1|500|1||||73rd3n7a383q3r333wl0d53y3k
487|Giratina|13.14|150.100.120.100.120.90|1000|8487.100|40|37456|144617|0.2|200|1||||nbonn8reeqemrfrgeoayh4epl8
488|Cresselia|10|120.70.110.75.120.85|1000||100|37456|144617|0.1|500|1||||8eba89ewbga9ex8caa8pk28rbj
489|Phione|2|80.80.80.80.80.80|1000|490.100|40|37456|144617|0.2|200|0||||1c1d1ed6gzrh1wrirjju
490|Manaphy|2|100.100.100.100.100.100|3000||100|72410|570980|1.2|350|1||||849e82d61nnv1u1g1i1w1q1zju
491|Darkrai|15|70.90.90.135.90.125|2000||100|56773|343959|0.1|500|1||3491||rkrlgiizrmj0gwrngnrogxrpgr
492|Shaymin|3|100.100.100.100.100.100|2000|8492.100|40|56773|343959|0.2|200|1||||9899g39a0drq040f6lkvrr9b0g
493|Arceus|0|120.120.120.120.120.120|2000||100|56773|343959|0.1|500|1||||653m43661o7568dg6f3bd53y6h
494|Victini|10.1|100.100.100.100.100.100|8000||100|130431|1945728|0.1|500|1||||8e0rk0ew807zeteu8djzk2beea
495|Snivy|3|45.45.55.45.55.63|5000|496.40|20|98380|1081265|0.3|200|0||||ga0ig30d97f0k3
496|Servine|3|60.60.75.60.75.83|6000|497.100|40|109753|1358028|1.3|350|0||||9899099a0b0c0df1f2069b
497|Serperior|3|75.75.95.75.95.113|8000||100|130431|1945728|2.3|500|0||||9899g3f3k1ov046l6q0n0o9b0g
498|Tepig|1|65.63.45.45.45.45|5000|499.40|20|98380|1081265|0.3|200|0||||jfa4a5rsa1rt63
499|Pignite|1.6|90.93.55.70.55.55|6000|500.100|40|109753|1358028|1.3|350|0||||8x0r0x609080de7z8wjz64
500|Emboar|1.6|110.123.65.100.65.65|8000||100|130431|1945728|2.3|500|0||3500||a3dd5zk5807trujz7ua8k8647w
501|Oshawott|2|55.55.45.63.45.45|5000|502.40|20|98380|1081265|0.3|200|0||||cjam7e1n1g1h1i
502|Dewott|2|75.75.60.83.60.60|6000|503.100,6503.100|40|109753|1358028|1.3|350|0||||1j1k1e1l1m1n1o1f1p1i1q
503|Samurott|2|95.100.85.108.70.70|8000||100|130431|1945728|2.3|500|0||||811k7e1l1n7g1u1i1w861x1q1z
504|Patrat|0|45.55.39.35.39.42|5000|505.100|40|98380|1081265|0.2|200|0||||3lc0rv3od2rw333i3k
505|Watchog|0|60.85.69.60.69.77|8000||100|130431|1945728|1.2|350|0|0|||3lc03n66rxryrz3idzd4d53k
506|Lillipup|0|45.60.45.25.45.55|5000|507.40|20|98380|1081265|0.3|200|0||||cbc03nd23r333i
507|Herdier|0|65.80.65.35.65.60|6000|508.100|40|109753|1358028|1.3|350|0||||653m4366s0673r3b3k
508|Stoutland|0|85.110.90.45.90.80|8000||100|130431|1945728|2.3|500|0|0|||653m4366386733dz3b3x3y3k
509|Purrloin|15|41.50.37.50.37.66|5000|510.100|40|98380|1081265|0.2|200|0||||gsghs1s2kskcgwgogx
510|Liepard|15|64.88.50.88.50.106|8000||100|130431|1945728|1.2|350|0|15|||gsghgikdkej0s3gngoj1ktki
511|Pansage|3|50.53.48.53.48.64|5000|512.100|40|98380|1081265|0.2|200|0||||98k409s40bbr04k36t
512|Simisage|3|75.98.63.98.63.101|8000||100|130431|1945728|1.2|350|0|3|||98s5g30k0df10406f60n9b0g
513|Pansear|1|50.53.48.53.48.64|5000|514.100|40|98380|1081265|0.2|200|0||||5w150s7x0zs6a16314
514|Simisear|1|75.98.63.98.63.101|8000||100|130431|1945728|1.2|350|0|1|||5w150x7x0zs7a1qu63a86414
515|Panpour|2|50.53.48.53.48.64|5000|516.100|40|98380|1081265|0.2|200|0||||7d1ks81rcinv1u1w7h
516|Simipour|2|75.98.63.98.63.101|8000||100|130431|1945728|1.2|350|0|2|||1j1k1e1l1m1f1p1i1w861q1z
517|Munna|10|76.25.45.67.55.24|5000|518.100|40|98380|1081265|0.2|200|0||||8e88898g8h8i8b8d8k
518|Musharna|10|116.55.85.107.95.29|8000||100|130431|1945728|1.2|350|0|10|||8e888f8g8h8i8j8d8p8qmi8k
519|Pidove|0.9|50.55.50.36.30.43|5000|520.40|20|98380|1081265|0.3|200|0||||2y2z36d2323334
520|Tranquill|0.9|62.77.62.50.42.65|6000|521.100|40|109753|1358028|1.3|350|0||||352z36373839323b3c
521|Unfezant|0.9|80.115.80.65.55.93|8000||100|130431|1945728|2.3|500|0|9|||352z3666ny393aak3b3jal3k
522|Blitzle|4|45.60.32.50.32.76|5000|523.100|40|98380|1081265|0.2|200|0||||4mp6p7p8jdp9je4tpa
523|Zebstrika|4|75.100.63.80.63.116|8000||100|130431|1945728|1.2|350|0|4|||4mp6p7p8jdp94r4k4tpb4vpa
524|Roggenrola|12|55.75.85.25.25.15|5000|525.40|20|98380|1081265|0.3|200|0||||s9n4c69x9ojw9p
525|Boldore|12|70.105.105.50.40.20|6000|526.100|40|109753|1358028|1.3|350|0||||lic69x9vjw9wlkc0sa9u
526|Gigalith|12|85.135.130.60.80.25|8000||100|130431|1945728|2.3|500|0||||9vn4c69w9xg79s9p9tdt9ug9
527|Woobat|10.9|65.45.43.55.43.72|5000|528.100|40|98380|1081265|0.2|200|0||||8e88893g8h8aex188k
528|Swoobat|10.9|67.57.55.77.55.114|8000||100|130431|1945728|1.2|350|0|10|||8e888f8g178i8j8d188q1b8k
529|Drilbur|8|60.85.40.30.45.68|5000|530.100|40|98380|1081265|0.2|200|0||||70mk575051b8c8b955
530|Excadrill|8.16|110.135.60.50.65.88|8000||100|130431|1945728|1.2|350|0||3530||704yh65051b8c8b9h7595ah8
531|Audino|0|103.60.86.60.86.50|6000||100|109753|1358028|0.1|500|0||3531||sbscky5jsd3q683i6f6g3y6h
532|Timburr|6|75.80.55.25.35.35|5000|533.40|20|98380|1081265|0.3|200|0||||7qse7l7msf8w92
533|Gurdurr|6|85.105.85.40.50.40|6000|534.100|40|109753|1358028|1.3|350|0||||sg8wsh7u95857mbvsisj
534|Conkeldurr|6|105.140.95.55.65.45|8000||100|130431|1945728|2.3|500|0||||8x8t7l857m7t8w927p957v7w
535|Tympole|2|50.50.40.50.40.64|5000|536.40|20|98380|1081265|0.3|200|0||||1c9e1e1m1ugz1w
536|Palpitoad|2.8|75.65.55.65.55.69|6000|537.100|40|109753|1358028|1.3|350|0||||1j1kmx1l511f1p1i1q
537|Seismitoad|2.8|105.95.75.85.75.74|8000||100|130431|1945728|2.3|500|0||||7d1k1e501m1f1ub91i1x7h5a
538|Throh|6|120.100.85.30.85.45|100||100|18000|6008|0.1|500|0|6|||skslsm8z7m948wsnk7957v7w
539|Sawk|6|75.125.75.30.75.85|100||100|18000|6008|0.1|500|0|6|||7q8tso857m7t8w7psp957v7w
540|Sewaddle|11.3|45.53.70.40.60.42|5000|541.40|20|98380|1081265|0.3|200|0||||2021h5kr24f026
541|Swadloon|11.3|55.63.90.50.80.42|6000|542.100|40|109753|1358028|1.3|350|0||||98282k2o2p2cf226cp
542|Leavanny|11.3|75.103.80.70.80.92|8000||100|130431|1945728|2.3|500|0|11|||2r282k2o0b2c2t266qsq2w6t
543|Venipede|11.7|30.45.59.30.39.57|5000|544.40|20|98380|1081265|0.3|200|0||||5e5f5c2csr2549
544|Whirlipede|11.7|40.55.99.40.79.47|6000|545.100|40|109753|1358028|1.3|350|0||||2r282k472p0e2q26cp
545|Scolipede|11.7|60.100.89.55.69.112|8000||100|130431|1945728|2.3|500|0||3545||2r282k472phy2q262u2vcp4c
546|Cottonee|3.17|40.27.60.37.50.66|5000|547.100|40|98380|1081265|0.2|200|0||||0h6j02ss0dbr045n0g
547|Whimsicott|3.17|60.67.85.77.75.116|8000||100|130431|1945728|1.2|350|0|3|||980109ngstf104hl060n9b5o
548|Petilil|3|45.35.50.70.50.30|5000|549.100,6549.100|40|98380|1081265|0.2|200|0||||nf0i020k0dbr046l0g
549|Lilligant|3|70.60.75.110.75.90|8000||100|130431|1945728|1.2|350|0|3|||0h0ibs0a0dbr0f6l060nsu0g
550|Basculin|2|70.92.65.80.55.98|5000|902.100,8902.100|40|98380|1081265|0.2|200|0||||7d1d82d67f1f1u1i1q
551|Sandile|8.15|50.72.35.35.35.65|5000|552.40|20|98380|1081265|0.3|200|0||||704ymjkcc7kg54
552|Krokorok|8.15|60.82.45.45.45.74|6000|553.100|40|109753|1358028|1.3|350|0||||gs3m5750keb8c8b95a
553|Krookodile|8.15|95.117.80.65.70.92|8000||100|130431|1945728|2.3|500|0||||704yi35051b8c8b9go595aki
554|Darumaka|1|70.90.45.15.45.50|5000|555.100,8555.100|40|98380|1081265|0.2|200|0||||9za0a57x807za163a2
555|Darmanitan|1|105.140.55.30.55.95|8000||100|130431|1945728|1.2|350|0|1|||a3a4a57x80616263jza864a2
556|Maractus|3|75.86.67.106.67.60|6000||100|109753|1358028|0.1|500|0|3|||0h0i020k0dbr046l060ng50g
557|Dwebble|11.12|50.65.85.35.35.55|5000|558.100|40|98380|1081265|0.2|200|0||||9vn4c62o9xg79s269u
558|Crustle|11.12|70.105.125.65.75.45|8000||100|130431|1945728|1.2|350|0|11|||2r282k2o9x2c2t269psq9u2w
559|Scraggy|15.6|50.75.70.35.70.48|5000|560.100|40|98380|1081265|0.2|200|0||||gsghs1gukekc7n7pgq
560|Scrafty|15.6|65.90.115.45.115.58|8000||100|130431|1945728|1.2|350|0||3560||7j7k7lsvswkc8wqnsx95gq7w
561|Sigilyph|10.9|72.58.80.103.80.97|6000||100|109753|1358028|0.1|500|0|10|||8e88898g178aex8d18sy1b8k
562|Yamask|13|38.30.85.55.65.30|5000|563.100|40|98380|1081265|0.2|200|0||||auh0h1b6b1b2h3ayb3
563|Cofagrigus|13|58.50.145.95.105.30|8000||100|130431|1945728|1.2|350|0|13|||prb5awb0pnb2axaypsb7ptb3
564|Tirtouga|2.12|54.78.103.53.45.22|60|565.100|40|8000|2168|0.2|200|0||||81am821r9xaq1u9p1q
565|Carracosta|2.12|74.108.133.83.65.32|100||100|18000|6008|1.2|350|0|2|||811d821r9x1f1u9t1w869u1q
566|Archen|12.9|55.112.45.74.45.70|60|567.100|40|8000|2168|0.2|200|0||||9vn39m9r9xg73a349u
567|Archeops|12.9|75.140.65.112.65.110|100||100|18000|6008|1.2|350|0||||353e363z9x3932349t3j9u3c
568|Trubbish|7|50.50.62.40.62.65|5000|569.100|40|98380|1081265|0.2|200|0||||5e5f5c472l0e2m492x
569|Garbodor|7|80.95.82.60.82.75|8000||100|130431|1945728|1.2|350|0|7|||5e5f5c472l0e4a492u4b4c2x
570|Zorua|15|40.65.40.80.40.65|5000|571.100|40|98380|1081265|0.2|200|0||||gggtgiiwgkglgwgngx
571|Zoroark|15|60.105.60.120.60.105|8000||100|130431|1945728|1.2|350|0||||gsghgikdkeglszgngoj1ktki
572|Minccino|0|55.50.40.40.40.75|5000|573.100|40|98380|1081265|0.2|200|0||||77db3n3o38fe333i3k
573|Cinccino|0|75.95.60.65.60.115|8000||100|130431|1945728|1.2|350|0|0|||77scrvt0d2p4333i3wd4d53k
574|Gothita|10|45.30.50.55.65.45|5000|575.40|20|98380|1081265|0.3|200|0||||878889ac8beu8d
575|Gothorita|10|60.45.70.75.85.55|6000|576.100|40|109753|1358028|1.3|350|0||||8e888f8g8h8i8j8d8k
576|Gothitelle|10|70.55.95.95.110.65|8000||100|130431|1945728|2.3|500|0|10|||8e888f8g8h8i8j8d8p8qmi8k
577|Solosis|10|45.30.40.105.50.20|5000|578.40|20|98380|1081265|0.3|200|0||||8788898i8beu8d
578|Duosion|10|65.40.50.125.60.30|6000|579.100|40|109753|1358028|1.3|350|0||||8e888f8g8h8i8j8d8k
579|Reuniclus|10|110.65.75.125.85.30|8000||100|130431|1945728|2.3|500|0|10|||8e888f8g8h8i8j8d8p8qmi8k
580|Ducklett|2.9|62.44.50.44.50.55|5000|581.100|40|98380|1081265|0.2|200|0||||35e1t11l172h3a1w1b
581|Swanna|2.9|75.87.63.87.63.98|8000||100|130431|1945728|1.2|350|0|2|||1j1k1e1l1m2hat181w861q1b
582|Vanillite|5|36.50.50.65.60.44|5000|583.40|20|98380|1081265|0.3|200|0||||cqcrcsjcaninio
583|Vanillish|5|51.65.65.80.75.59|6000|584.100|40|109753|1358028|1.3|350|0||||ignucsctjcanntiocx
584|Vanilluxe|5|71.95.85.110.95.79|8000||100|130431|1945728|2.3|500|0||||cqcrcsctjcimntcviocwe5t2
585|Deerling|0.3|60.60.50.40.50.75|5000|586.100|40|98380|1081265|0.2|200|0||||3lc0g33od2p4336q3k
586|Sawsbuck|0.3|80.100.70.60.70.95|8000||100|130431|1945728|1.2|350|0|0|||3lc03n3od2kr333i6q3x6t3k
587|Emolga|4.9|55.75.60.75.60.103|6000||100|109753|1358028|0.1|500|0|4|||4d4e4f4g31t34r4k18pb1bt4
588|Karrablast|11|50.75.45.40.45.60|5000|589.100|40|98380|1081265|0.2|200|0||||2r282k2o2phy24i12w
589|Escavalier|11.16|70.135.105.60.105.20|8000||100|130431|1945728|1.2|350|0|11|||20t52k6st62c2t26h72vhe2w
590|Foongus|3.7|69.55.45.55.55.15|5000|591.100|40|98380|1081265|0.2|200|0||||nf0i0j0k0bkrf0490g
591|Amoonguss|3.7|114.85.70.85.80.30|8000||100|130431|1945728|1.2|350|0|3|||980i0j0k0dkrf049k39d6t0p
592|Frillish|2.13|55.40.50.65.85.40|5000|593.100|40|98380|1081265|0.2|200|0||||9h9e9f1l7fb21gay7h
593|Jellicent|2.13|100.60.70.85.105.60|8000||100|130431|1945728|1.2|350|0|2|||1c1kck1lgyb21p1iay1y1zb3
594|Alomomola|2|165.75.80.40.45.65|6000||100|109753|1358028|0.1|500|0|2|||1j1d82831m1f1ubk1w861qbl
595|Joltik|11.4|50.47.50.57.50.65|5000|596.100|40|98380|1081265|0.2|200|0||||gdge6w6xt7fpfqah2f
596|Galvantula|11.4|70.77.60.97.60.108|8000||100|130431|1945728|1.2|350|0|11|||27fo296x4hkn2d2eah2i2f4l
597|Ferroseed|3.16|44.50.91.24.86.10|5000|598.100|40|98380|1081265|0.2|200|0||||98kq09t80bkrf0h76t
598|Ferrothorn|3.16|74.94.131.54.116.20|8000||100|130431|1945728|1.2|350|0|3|||98kq09t90bkrf0h76q9dhe6t
599|Klink|16|40.55.70.45.60.30|5000|600.40|20|98380|1081265|0.3|200|0||||lwm2iro1o2m4m0
600|Klang|16|60.80.95.70.85.50|6000|601.100|40|109753|1358028|1.3|350|0||||iqh6lym1itpgiuh7he
601|Klinklang|16|60.100.115.70.85.90|8000||100|130431|1945728|2.3|500|0||||lwtairtbt6o1m4h7m0ivhetc
602|Tynamo|4|35.55.40.45.40.60|5000|603.40|20|98380|1081265|0.3|200|0||||frp6p7jd4rje4t
603|Eelektrik|4|65.85.70.75.70.40|6000|604.100|40|109753|1358028|1.3|350|0||||4d4e4f4g4h4i4j4k4l
604|Eelektross|4|85.115.80.105.80.50|8000||100|130431|1945728|2.3|500|0||3604||4mp6aebojd4qbp4tahpb4lpa
605|Elgyem|10|55.55.55.85.55.30|5000|606.100|40|98380|1081265|0.2|200|0||||8e88898g8h8i8b8d8k
606|Beheeyem|10|75.75.75.125.95.40|8000||100|130431|1945728|1.2|350|0|10|||8e888f8g8h8i8j8d8p8q8k8r
607|Litwick|13.1|50.30.55.65.55.20|5000|608.40|20|98380|1081265|0.3|200|0||||auavtd10te0vay
608|Lampent|13.1|60.40.60.95.60.55|6000|609.100|40|109753|1358028|1.3|350|0||||lm15b65wtfb20vtg0u7x
609|Chandelure|13.1|60.55.90.145.90.80|8000||100|130431|1945728|2.3|500|0||3609||0q0r0sqtb15yrcay0w1914b3
610|Axew|14|46.87.60.30.40.57|5000|611.40|20|98380|1081265|0.3|200|0||||thejedeqefegeh
611|Fraxure|14|66.117.70.40.50.67|6000|612.100|40|109753|1358028|1.3|350|0||||eiejekel38eqefj3ep
612|Haxorus|14|76.147.90.60.70.97|8000||100|130431|1945728|2.3|500|0||||eiejedtieeeqefj3eheseptj
613|Cubchoo|5|55.70.40.60.40.40|5000|614.100|40|98380|1081265|0.2|200|0||||e0idqle2iinpe3aoqj
614|Beartic|5|95.130.80.70.80.50|8000||100|130431|1945728|1.2|350|0||||igidieihiiase4aoqonsaptk
615|Cryogonal|5|80.50.50.95.135.105|6500||100|115153|1500933|0.1|500|0||||cqcrcsctjccuancviocwe5oe
616|Shelmet|11|50.40.85.40.65.25|5000|617.100|40|98380|1081265|0.2|200|0||||2728292o2p2cfq262f
617|Accelgor|11|80.70.40.100.60.145|8000||100|130431|1945728|1.2|350|0|11|||272g292a2bkn2dmc2e2i2fmd
618|Stunfisk|8.4|109.66.84.81.99.32|6000||100|109753|1358028|0.1|500|0|8|||mwtlmxtmtnn1tomv4sn2tp4w
619|Mienfoo|6|45.85.50.55.50.65|5000|620.100|40|98380|1081265|0.2|200|0||||8xsebuld7mtqbx7p7w
620|Mienshao|6|65.125.60.95.60.105|8000||100|130431|1945728|1.2|350|0||||8xtr7rld7m948v927p957v7w
621|Druddigon|14|77.120.90.60.90.48|6000||100|109753|1358028|0.1|500|0|14|||eiejnxj2tseqefj3eheseptj
622|Golett|8.13|59.74.50.35.50.35|5000|623.100|40|98380|1081265|0.2|200|0||||lmazn8tt51lql354l8
623|Golurk|8.13|89.124.80.55.80.55|8000||100|130431|1945728|1.2|350|0||3623||70c557tunab8c8b9l5595ane
624|Pawniard|15.16|45.85.70.40.40.60|5000|625.40|20|98380|1081265|0.3|200|0||||tvtwlytxgmm4go
625|Bisharp|15.16|65.125.100.60.70.70|6000|983.100|40|109753|1358028|1.3|350|0||||gsiqh6kdkekfkggoh7kih8
626|Bouffalant|0|95.110.95.40.95.55|6000||100|109753|1358028|0.1|500|0|0|||tyc03n3od2tz333idzd4d53k
627|Rufflet|0.9|70.83.50.37.50.60|5000|628.100,6628.100|40|98380|1081265|0.2|200|0||||4142363zi8393a3i3c
628|Braviary|0.9|100.123.75.57.75.80|8000||100|130431|1945728|1.2|350|0||||4142363zi8393a343iu03c3k
629|Vullaby|15.9|70.55.75.45.65.60|5000|630.100|40|98380|1081265|0.2|200|0||||352z363740i53ago3c
630|Mandibuzz|15.9|110.65.105.55.95.80|8000||100|130431|1945728|1.2|350|0||||2y2z363740i5u134gou0gq3c
631|Heatmor|1|85.97.66.105.66.65|6000||100|109753|1358028|0.1|500|0|1|||5wa45x0y8061a1136319f7a2
632|Durant|11.16|58.109.112.48.48.109|6000||100|109753|1358028|0.1|500|0|11|||20u2hwm12phy2q26h72vhe2w
633|Deino|15.14|52.65.50.45.50.38|5000|634.40|20|98380|1081265|0.3|200|0||||u3nhekeqgmeggo
634|Zweilous|15.14|72.85.70.65.70.58|6000|635.100|40|109753|1358028|1.3|350|0||||eighi3elkekfkggoki
635|Hydreigon|15.14|92.105.90.125.90.98|8000||100|130431|1945728|2.3|500|0||||gggtu4s2u5glgwgnu6j4gxj5
636|Larvesta|11.1|55.85.55.50.55.60|80|637.100|40|8000|3848|0.2|200|0||||2r285z2o2p2c2t632w
637|Volcarona|11.1|85.60.65.135.105.100|100||100|18000|6008|1.2|350|0||||0q150s2au75yrc2e0w192f14
638|Cobalion|16.6|91.90.129.90.72.108|5000||100|98380|1081265|0.1|500|1||||iqu8ogu9bvjaq5o292oiheokua
639|Terrakion|12.6|91.129.90.72.90.108|5000||100|98380|1081265|0.1|500|1||||9km5c69wbv919o9s7p9t9uo87v
640|Virizion|3.6|91.90.72.90.129.108|5000||100|98380|1081265|0.1|500|1||||00m5090abv91040f7ppmubua6t
641|Tornadus|9|79.115.70.125.80.111|5000|8641.100|40|98380|1081265|0.2|200|1||||35e13gq817393aucak18udueuf
642|Thundurus|4.9|79.115.70.125.80.111|5000|8642.100|40|98380|1081265|0.2|200|1||||4de1ae4g4039jeug34ahbquepa
643|Reshiram|14.1|100.120.100.150.120.90|5000||100|98380|1081265|0.1|500|1||||uh0ruimn0zujoseneo0wotj5ea
644|Zekrom|14.4|100.150.120.120.100.90|5000||100|98380|1081265|0.1|500|1||||eip6ekj2jdqqefegeh4t4vukep
645|Landorus|8.9|89.125.90.115.80.101|5000|8645.100|40|98380|1081265|0.2|200|1||||4x2zmxtmfl2hc853b918mz5aal
646|Kyurem|14.5|125.130.90.130.90.95|5000|8646.100,9646.100|40|98380|1081265|0.2|200|1||||einuekmnjcasefosehiootepof
647|Keldeo|2.6|91.72.90.129.90.108|6500|8647.100|40|115153|1500933|0.2|200|1||||7du81e1lj9p01pgzsj1i7h1zul
648|Meloetta|0.10|100.77.77.128.128.90|8000|8648.100|40|130431|1945728|0.2|200|1||||6988icc18m8aumjn8pjoc28k6h
649|Genesect|11.16|71.120.95.120.95.99|8000||100|130431|1945728|0.1|500|1||||2riqun2aajaf2duo2eh7okup2f
650|Chespin|3|56.61.65.48.45.38|10000|651.40|20|149117|2571696|0.3|200|0||||gas509f1f2f06q
651|Quilladin|3|61.78.95.56.58.57|12500|652.100|40|170480|3399047|1.3|350|0||||9899g39ak1f1f26q6t
652|Chesnaught|3.6|88.107.122.74.75.64|20000||100|226019|6116559|2.3|500|0||3652||98kqg38zk1f1977p6q9duq9b7v
653|Fennekin|1|40.45.40.62.60.60|10000|654.40|20|149117|2571696|0.3|200|0||||0q0r0s120u0v13
654|Braixen|1|59.59.58.90.70.73|12500|655.100|40|170480|3399047|1.3|350|0||||0q0r0y0z11120u1314
655|Delphox|1.10|75.69.72.114.100.104|20000||100|226019|6116559|2.3|500|0||3655||5w0r5x0y11ur0u8d0w191a148k
656|Froakie|2|41.56.40.62.44.71|10000|657.40|20|149117|2571696|0.3|200|0||||811d1ech1p1h1i
657|Frogadier|2|54.63.52.83.56.97|12500|658.100|40|170480|3399047|1.3|350|0||||7d1k1e1lchnv1p1i7h
658|Greninja|2.15|72.95.67.103.71.122|20000||100|226019|6116559|2.3|500|0||3658||7d1k821r1s1tgw1igous1x1qgx
659|Bunnelby|0|38.36.38.32.36.57|10000|660.100|40|149117|2571696|0.2|200|0||||696aicutd2uuuv763k
660|Diggersby|0.8|85.56.77.50.77.78|20000||100|226019|6116559|1.2|350|0|0|||693m4366uwlc68b96f3x5a6h
661|Fletchling|0.9|45.50.43.40.38.62|10000|662.40|20|149117|2571696|0.3|200|0||||412z3638323334
662|Fletchinder|1.9|62.73.55.56.52.84|12500|663.100|40|170480|3399047|1.3|350|0||||0q0r3660177za6jz64
663|Talonflame|1.9|78.81.71.74.69.126|20000||100|226019|6116559|2.3|500|0|9|||2ye1360y1739fm13343ja21b
664|Scatterbug|11|38.35.40.27.25.35|10000|665.40|20|149117|2571696|0.3|200|0||||2021h5ux242526
665|Spewpa|11|45.22.60.27.30.29|12500|666.100|40|170480|3399047|1.3|350|0||||2728292a2b2c2d2e2f
666|Vivillon|11.9|80.52.50.90.50.89|20000||100|226019|6116559|2.3|500|0|11|||27fo293g2bkn2d2e182i2f1b
667|Litleo|1.0|62.50.58.73.54.72|10000|668.100|40|149117|2571696|0.2|200|0||||q778c90y1o7568136h
668|Pyroar|1.0|86.68.72.109.66.106|20000||100|226019|6116559|1.2|350|0||3668||0q0r5x0y111268136f1914ca
669|Flabebe|17|44.38.39.61.79.42|40|670.40|20|3000|968|0.3|200|0||||5p5h5i6e5sfx5t
670|Floette|17|54.45.47.75.98.52|70|671.100|40|8000|2948|1.3|350|0||3670||5g5h5i5q5r5l5m5nuy5u5v5o
671|Florges|17|78.65.68.112.154.75|100||100|18000|6008|2.3|500|0||||5g5h5i5q5r5l5m5nuy5uuz5o
672|Skiddo|3|66.65.48.62.57.52|10000|673.100|40|149117|2571696|0.2|200|0||||0hs5090k0df1f26l6t
673|Gogoat|3|123.100.62.97.81.68|20000||100|226019|6116559|1.2|350|0||||986j099av06o046q069d9b0g
674|Pancham|6|67.82.62.46.48.43|60|675.100|40|8000|2168|0.2|200|0||||v18tsm8zsw94bz7u7w
675|Pangoro|6.15|95.124.78.69.71.58|100||100|18000|6008|1.2|350|0|6|||8x8t8y8z9091kg92go957wki
676|Furfrou|0|75.80.60.65.90.102|12500||100|170480|3399047|0.1|500|0|0|||653mv26638673r3i3b3x3y3k
677|Espurr|10|62.48.54.63.60.68|10000|678.100|40|149117|2571696|0.2|200|0||||8e88898g8mac8b8d8k
678|Meowstic|10|74.48.76.83.81.104|20000||100|226019|6116559|1.2|350|0||3678||8e888f8g8h8i8j8d8p8q8k8r
679|Honedge|16.13|45.80.100.35.37.28|10000|680.40|20|149117|2571696|0.3|200|0||||nziqlnv3o2v4h7
680|Doublade|16.13|59.110.150.45.49.35|12500|681.100,8681.100|40|170480|3399047|1.3|350|0||||65iqh6m1ajlql3h7h8
681|Aegislash|16.13|60.50.140.50.140.60|120||100|18000|8648|2.3|500|0|16|||lwv5h6ainaafagh7ayv6heb3
682|Spritzee|17|78.52.60.63.65.23|10000|683.100|40|149117|2571696|0.2|200|0||||5g5h5issv76e5s5n5o
683|Aromatisse|17|101.72.72.99.89.29|20000||100|226019|6116559|1.2|350|0|17|||5g5h5i5q5r5l5m5nuy5uuz5o
684|Swirlix|17|62.48.66.59.57.49|10000|685.100|40|149117|2571696|0.2|200|0||||5g5h5issv76e5s5n5o
685|Slurpuff|17|82.80.86.85.75.72|20000||100|226019|6116559|1.2|350|0|17|||hf5h5iv85k5lhk5nhl5uuzhm
686|Inkay|15.10|53.54.53.37.46.45|10000|687.100|40|149117|2571696|0.2|200|0||||gsghi3gjlpq0gmaagq
687|Malamar|15.10|86.92.88.68.75.73|20000||100|226019|6116559|1.2|350|0||3687||gsghi3kdkebhkgaagogpbjki
688|Binacle|12.2|42.52.67.39.56.50|10000|689.100|40|149117|2571696|0.2|200|0||||9vn49m9w1nds9s1w9u
689|Barbaracle|12.2|72.105.115.54.86.68|20000||100|226019|6116559|1.2|350|0||3689||9v9l9m9r9x1f9s9t1wdt9u1q
690|Skrelp|7.2|50.60.60.60.60.30|60|691.100|40|8000|2168|0.2|200|0||||819e5c1l7faq1u497h
691|Dragalge|7.14|65.75.90.97.123.44|100||100|18000|6008|1.2|350|0||3691||07v96k6mvavbme0meoj4j50p
692|Clauncher|2|50.53.62.58.63.44|10000|693.100|40|149117|2571696|0.2|200|0||||cjamvc1rcfvd1p1w7h
693|Clawitzer|2|71.73.88.120.89.59|20000||100|226019|6116559|1.2|350|0|2|||1c1k1e1lcfch1p1i1v1x1znw
694|Helioptile|4.0|44.38.33.61.43.70|10000|695.100|40|149117|2571696|0.2|200|0||||4d4ec94g4h4qbp764w
695|Heliolisk|4.0|62.55.52.109.94.109|20000||100|226019|6116559|1.2|350|0|4|||4d4e4f4g1o4i4j6fah4uca4l
696|Tyrunt|12.14|58.89.77.45.45.48|10000|697.100|40|149117|2571696|0.2|200|0||||9vn49m9wtseq9sj39u
697|Tyrantrum|12.14|82.121.119.69.59.71|20000||100|226019|6116559|1.2|350|0||||9v9q9mel9xq69oeh9tes9uep
698|Amaura|12.5|77.59.50.67.63.46|10000|699.100|40|149117|2571696|0.2|200|0||||e0idiedhjcvean9pcx
699|Aurorus|12.5|123.77.72.99.92.58|20000||100|226019|6116559|1.2|350|0||||dlvfdnctmuvgdpdkiodqoedr
700|Sylveon|17|95.65.65.110.130.60|15000||100|190187|4269075|1.2|350|0||||5g5h5i5q5r5l5m5nuy5uuz5o
701|Hawlucha|6.9|78.92.75.74.63.118|15000||100|190187|4269075|0.1|500|0||3701||352z7r3zvh393234sxu03c7w
702|Dedenne|4.17|67.58.57.81.67.101|12500||100|170480|3399047|0.1|500|0|4|||4d4e4f4gst4i4j5nah4u4l5o
703|Carbink|12.17|50.50.150.50.150.50|15000||100|190187|4269075|0.1|500|0|12|||9v9l9mdh9xli5shllkdq9u5v
704|Goomy|14|45.50.35.55.75.40|10000|705.40,6705.40|20|149117|2571696|0.3|200|0||||uhejvivjefegu6
705|Sliggoo|14|68.75.53.83.113.60|12500|706.100|40|170480|3399047|1.3|350|0||||eiejekel1oemeneoep
706|Goodra|14|90.100.70.110.150.80|20000||100|226019|6116559|2.3|500|0||||eionekj2tsemenu6ehj4j5tj
707|Klefki|16.17|57.80.91.80.87.75|12500||100|170480|3399047|0.1|500|0|16|||ipiqh6vkstq4m45nh7vlojhm
708|Phantump|13.3|43.70.48.50.60.38|10000|709.100|40|149117|2571696|0.2|200|0||||nbazn8tt0blql36ql8
709|Trevenant|13.3|85.110.76.65.82.56|20000||100|226019|6116559|1.2|350|0|13|||lmazvmlonalqf2l5kvls9bne
710|Pumpkaboo|13.3|49.66.70.44.55.51|10000|711.100|40|149117|2571696|0.2|200|0||||nbazvmttvnlqf26ql8
711|Gourgeist|13.3|65.90.122.58.75.84|20000||100|226019|6116559|1.2|350|0|13|||lmazvm9analql36ql5ls6tl8
712|Bergmite|5|55.69.85.32.35.28|10000|713.100,6713.100|40|149117|2571696|0.2|200|0||||qkvovpe2nonpe3aoqj
713|Avalugg|5|95.117.184.44.46.28|20000||100|226019|6116559|1.2|350|0||||igidieihiiase4aoqonsaptk
714|Noibat|9.14|40.30.35.45.40.55|10000|715.100|40|149117|2571696|0.2|200|0||||fifj3fvqvremfmu61b
715|Noivern|9.14|85.70.80.97.80.123|20000||100|226019|6116559|1.2|350|0||||fifj3ffk17emfmeo18j41bvs
716|Xerneas|17|126.131.95.131.98.99|10000||100|149117|2571696|0.1|500|1||||5g5hhh5k5lhkfv5mfxhlvthuvu
717|Yveltal|15.9|126.131.95.131.98.99|10000||100|149117|2571696|0.1|500|1||||gs2zi3kdflgl2hgw18gogxalki
718|Zygarde|14.8|108.100.121.81.95.95|10000|9718.100|40|149117|2571696|1.3|350|1||||ei70ekel51b8efegb9ehep5atj
719|Diancie|12.17|50.100.150.100.150.50|20000||100|226019|6116559|0.1|500|1||3719||9v5h9mdhst9o5s9shldkikvuo9
720|Hoopa|10.13|80.110.60.150.130.70|20000|8720.100|40|226019|6116559|0.2|200|1||||8evv898gb1b28j8o8dayh48k8r
721|Volcanion|1.2|80.110.120.130.90.70|20000||100|226019|6116559|0.1|500|1||||0q1k0r0yd60u1p0v131if71z14
722|Rowlet|3.9|68.55.55.50.50.42|25000|723.40|20|258399|8084343|0.3|200|0||||0001094497fm6q
723|Dartrix|3.9|78.75.75.70.70.52|28950|724.100,6724.100|40|282173|9711368|1.3|350|0||||98e1093g0b0d17f1f2069b
724|Decidueye|3.13|78.107.75.100.100.70|35150||100|317016|12377313|2.3|500|0||||986j09tt0b0l04ay6q9d0n6tb3
725|Litten|1|45.65.40.60.40.70|25000|726.40|20|258399|8084343|0.3|200|0||||5w155z7ya1ox63
726|Torracat|1|65.85.50.80.50.90|28950|727.100|40|282173|9711368|1.3|350|0||||0q0r0x600z101112a61314
727|Incineroar|1.15|95.115.90.80.90.60|35150||100|317016|12377313|2.3|500|0||||9za4a57xke7z6263jxa8k864ki
728|Popplio|2|50.54.54.66.56.40|25000|729.40|20|258399|8084343|0.3|200|0||||cj9e7e7gcmvw1i
729|Brionne|2|60.69.69.91.81.50|28950|730.100|40|282173|9711368|1.3|350|0||||1c1k1e1l1m1n1och1p1i1z
730|Primarina|2.17|80.74.74.126.116.60|35150||100|317016|12377313|2.3|500|0||||9h9e1e1lvxvycm5t1i1x1y1z5o
731|Pikipek|0.9|35.75.30.30.30.65|25000|732.40|20|258399|8084343|0.3|200|0||||2y2z3n44323334
732|Trumbeak|0.9|55.85.50.40.50.75|28950|733.100|40|282173|9711368|1.3|350|0||||352z366640393a3b3c
733|Toucannon|0.9|80.120.75.75.75.60|35150||100|317016|12377313|2.3|500|0|9|||352z363738443aak3b3jal3k
734|Yungoos|0|48.70.30.30.30.45|25000|735.100|40|258399|8084343|0.2|200|0||||3lc0793od2ha3r3i3k
735|Gumshoos|0|88.110.60.55.60.45|30450||100|290857|10344365|1.2|350|0|0|||sbvz3n3od23q3r3i3bd4d53k
736|Grubbin|11|47.62.45.55.45.46|25000|737.40|20|258399|8084343|0.3|200|0||||w06v2k2p2qp526
737|Charjabug|11.4|57.82.95.55.75.36|28950|738.100|40|282173|9711368|1.3|350|0||||2r4e2k2ojd2c2q26cp
738|Vikavolt|11.4|77.70.90.145.75.43|35150||100|317016|12377313|2.3|500|0|11|||27fo296x4hkn2d2eah2i2f4l
739|Crabrawler|6|47.82.57.42.47.63|25000|740.100|40|258399|8084343|0.2|200|0||||7q8t8y8z7m917n7p7w
740|Crabominable|6.5|97.132.77.62.67.43|30450||100|290857|10344365|1.2|350|0||3740||7j8t8ye2907t7n7pao95qj7w
741|Oricorio|1.9|75.70.70.98.70.93|26150||100|265466|8551835|0.1|500|0|1|||0q0r0s3g0z5y0u131819141b
742|Cutiefly|11.17|40.45.40.55.40.84|25000|743.100|40|258399|8084343|0.2|200|0||||27fo296xw16efq5n2f
743|Ribombee|11.17|60.55.60.95.70.124|30450||100|290857|10344365|1.2|350|0|11|||272g292a2b5l2d2e5n2i2f5o
744|Rockruff|12|45.65.40.30.40.60|25000|745.100,8745.100,9745.100|40|258399|8084343|0.2|200|0||||9vn49m9w9xg79s9p9u
745|Lycanroc|12|75.115.65.55.65.112|30450||100|290857|10344365|1.2|350|0|12|||9v9q9m9w9xw29ody9tdt9uo9
746|Wishiwashi|2|45.20.20.25.25.40|25000|8746.100|40|258399|8084343|0.2|200|0|2|||7d1k1e1lcfch1p1i1v1x7h1z
747|Mareanie|7.2|50.53.62.43.52.45|25000|748.100|40|258399|8084343|0.2|200|0||||2n45461r2l0e2m1w2x
748|Toxapex|7.2|50.63.152.53.142.35|30450||100|290857|10344365|1.2|350|0|7|||2n5f82472l0e4a2u1w4b1q2x
749|Mudbray|8|70.100.70.45.55.45|25000|750.100|40|258399|8084343|0.2|200|0||||70mk575051w3535455
750|Mudsdale|8|100.125.100.55.85.35|30450||100|290857|10344365|1.2|350|0|8|||70mk575051b8c854b959555a
751|Dewpider|2.11|38.40.52.40.72.27|25000|752.100|40|258399|8084343|0.2|200|0||||7d1kvc2ocfaq1u267h
752|Araquanid|2.11|68.70.92.50.132.42|30450||100|290857|10344365|1.2|350|0|2|||1j1d822o1m1f1u261w861qcp
753|Fomantis|3|40.55.35.50.35.35|25000|754.100|40|258399|8084343|0.2|200|0||||0hs5090k0df1f26l6t
754|Lurantis|3|70.105.90.80.90.45|30450||100|290857|10344365|1.2|350|0|3|||9899099a0bf1f26qkv9d9b6t
755|Morelull|3.17|40.35.55.65.75.15|25000|756.100|40|258399|8084343|0.2|200|0||||0h6j02ss0dbr0f5n0g
756|Shiinotic|3.17|60.45.80.90.100.30|30450||100|290857|10344365|1.2|350|0|3|||0h0ibs0a0d5l0f5n060n0g5o
757|Salandit|7.1|48.44.40.71.40.77|25000|758.100|40|258399|8084343|0.2|200|0||||07080j6m03125d130p
758|Salazzle|7.1|68.64.60.111.60.117|30450||100|290857|10344365|1.2|350|0|7|||07080j6m116z5d130mw4140p
759|Stufful|0.6|70.75.50.45.50.50|25000|760.100|40|258399|8084343|0.2|200|0||||3lc0438z38673r923k
760|Bewear|0.6|120.125.80.55.60.60|30450||100|290857|10344365|1.2|350|0|0|||3sw530w67m673r3i7u3x7w3k
761|Bounsweet|3|42.30.38.30.38.32|25000|762.40|20|258399|8084343|0.3|200|0||||00w7g30d97f0w8
762|Steenee|3|52.40.48.40.48.62|28950|763.100|40|282173|9711368|1.3|350|0||||9899099a0df1f2069b
763|Tsareena|3|72.120.98.50.98.72|35150||100|317016|12377313|2.3|500|0||||98kqg3ng0bf1f06qkv9d9b6t
764|Comfey|17|51.52.90.82.110.100|26150||100|265466|8551835|0.1|500|0|17|||5g5h5i5qw95lfv5nuy5u5v5o
765|Oranguru|0.10|90.60.80.90.110.60|26150||100|265466|8551835|0.1|500|0|0|||jk78h95jsd8i688d6f6g8k6h
766|Passimian|6|100.120.90.40.60.80|26150||100|265466|8551835|0.1|500|0|6|||7jse7lwa7m948v927p957v7w
767|Wimpod|11.2|25.35.40.20.30.80|25000|768.100|40|258399|8084343|0.2|200|0||||2r282kd92p2c2t1w2w
768|Golisopod|11.2|75.125.140.60.90.40|30450||100|290857|10344365|1.2|350|0||3768||2r282k2o1m2c2q261w2v1qcp
769|Sandygast|13.8|55.55.80.70.45.15|25000|770.100|40|258399|8084343|0.2|200|0||||auh0mxwbb1b2h3mvb3
770|Palossand|13.8|85.75.110.100.75.35|30450||100|290857|10344365|1.2|350|0|13|||wcb5awwdpnb2axmvayb7mzb3
771|Pyukumuku|2|55.60.130.30.130.5|26150||100|265466|8551835|0.1|500|0|2|||1j1d82831m1f1ubk1w861qbl
772|Type: Null|0|95.95.95.95.95.59|25000|773.100|40|258399|8084343|0.2|200|0||||733mv26768dg6f
773|Silvally|0|95.95.95.95.95.95|30450||100|290857|10344365|1.2|350|0||||653mv2661o75686f3b3y6h
774|Minior|12.9|60.60.100.60.100.60|26150|8774.100|40|265466|8551835|0.2|200|0|12|||9k9qij3gweq69oakdkdq9u1b
775|Komala|0|65.115.65.75.95.65|26150||100|265466|8551835|0.1|500|0|0|||65c04366d23q3r3i3b3x3y3k
776|Turtonator|1.14|60.78.135.91.85.36|26150||100|265466|8551835|0.1|500|0|1|||0q0r0smn0zs70u13eoj4j514
777|Togedemaru|4.16|65.98.63.40.73.96|26150||100|265466|8551835|0.1|500|0|4|||4mp6p7p8jdit4r4kh7pbh8pa
778|Mimikyu|13.17|55.90.80.50.105.96|26150||100|265466|8551835|0.1|500|0|13|||nbazn8n9nawfl3hll5lshune
779|Bruxish|2.10|68.105.70.70.70.92|26150||100|265466|8551835|0.1|500|0|2|||1j1d8283bb1f1uaa1w861qbj
780|Drampa|0.14|78.60.85.135.91.36|26150||100|265466|8551835|0.1|500|0||3780||q778c95j1o75eneo6fj4vsca
781|Dhelmise|13.3|70.131.100.86.90.40|27500||100|273606|9107214|0.1|500|0||||lmazn8tt0blql36ql5wg6tl8
782|Jangmo-o|14|45.55.65.45.45.45|25000|783.40|20|258399|8084343|0.3|200|0||||thwhekeqefegeh
783|Hakamo-o|14.6|55.75.90.65.70.65|28950|784.100|40|282173|9711368|1.3|350|0||||8xejekel1o91eneoep
784|Kommo-o|14.6|75.110.125.100.105.85|35150||100|317016|12377313|2.3|500|0||||eionekwik6eqos7pu6esepjb
785|Tapu Koko|4.17|70.115.85.95.75.130|7500||100|125477|1794925|0.1|500|1||||4mho4n4o5khk4rqrhl4t4vvupa
786|Tapu Lele|10.17|70.85.75.130.115.95|7500||100|125477|1794925|0.1|500|1||||8e5h898g5l6e8j8o5n8d5v8k8r
787|Tapu Bulu|3.17|70.130.115.85.95.75|7500||100|125477|1794925|0.1|500|1||||98hog39a5kf2hkf0hl6q9bvu6t
788|Tapu Fini|2.17|70.75.115.95.130.85|7500||100|125477|1794925|0.1|500|1||||7d5h1e1l5l6e1pgz5n1i7h1z5v
789|Cosmog|10|43.29.31.29.31.37|7500|790.40|20|125477|1794925|0.3|200|0||||8e88o6bg8j8oaa
790|Cosmoem|10|43.29.131.29.131.37|7500|791.100,792.100|40|125477|1794925|1.3|350|0||||8e8889bg8mbh8jaabe
791|Solgaleo|10.16|137.137.107.113.89.97|7500||100|125477|1794925|2.3|500|1||||r1iqo6bgajitwjo7h7aabeeztc
792|Lunala|10.13|137.113.89.137.107.97|7500||100|125477|1794925|2.3|500|1||||8evv898gb1b28j8o8dayh48k8r
793|Nihilego|12.7|109.53.47.127.131.103|7500||100|125477|1794925|0.1|500|1||||dl08dhwk6mmewldp0mdkikdrwm
794|Buzzwole|11.6|107.139.139.53.53.79|7500||100|125477|1794925|0.1|500|1||||2r8t2k2o90wn2q26wo7p2wd07v
795|Pheromosa|11.6|71.137.37.137.37.151|7500||100|125477|1794925|0.1|500|1||||2r8t2k2o90ja2d2eqhwp2fd07v
796|Xurkitree|4|83.89.71.173.71.83|7500||100|125477|1794925|0.1|500|1||||4d4eae4g4h4i4je6wqahbqwre8
797|Celesteela|16.9|97.101.103.107.101.61|7500||100|125477|1794925|0.1|500|1||||e1h6ogai17o139hzh718heuews
798|Kartana|3.16|59.181.131.59.31.109|7500||100|125477|1794925|0.1|500|1||||kpiq969at6it97f0h76qol6twt
799|Guzzlord|15.14|223.101.53.97.53.43|7500||100|125477|1794925|0.1|500|1||||gsejs1gur9emgwszeogogxepki
800|Necrozma|10|97.107.101.127.89.79|7500|8800.100,9800.100|40|125477|1794925|0.2|200|1||||8e88898g8h8j8b8o8d8p8k8rwu
801|Magearna|16.17|80.95.115.130.115.65|28950||100|282173|9711368|0.1|500|1||3801||5hwvogai5l6eafraww5noj5vws
802|Marshadow|6.13|90.125.80.90.90.125|28950||100|282173|9711368|0.1|500|1||||8xazwx8znalq7n7o7pl5nc7v7w
803|Poipole|7|67.73.67.73.67.73|7500|804.100|40|125477|1794925|0.2|200|0||||5e0846c34a5d0m2u4c0p
804|Naganadel|7.14|73.73.73.127.73.121|7500||100|125477|1794925|1.2|350|1||||07on0jc3r9em5d050meoj50pwy
805|Stakataka|12.16|61.131.211.53.101.13|7500||100|125477|1794925|0.1|500|1||||9viq9m9wajit9o9sh79t9uo9tc
806|Blacephalon|1.13|53.127.53.151.79.107|7500||100|125477|1794925|0.1|500|1||||0q0rvv0yb1b20u0v13ayh4f714
807|Zeraora|4|88.112.75.102.80.143|28950||100|282173|9711368|0.1|500|1||3807||4m4e4n4ojdwzx0bp4s4t4vx1e8
808|Meltan|16|46.65.65.55.35.34|25000|809.100|40|258399|8084343|0.2|200|1||||iqh6lym1ajitiuhzh7x2x3oltc
809|Melmetal|16|135.143.143.80.65.34|28950||100|282173|9711368|1.2|350|1||||iqh6lym1ajitiuhzh7x2x3oltc
810|Grookey|3|50.65.50.40.40.65|40000|811.40|20|342580|14547712|0.3|200|0||||gas509f1f2f06q
811|Thwackey|3|70.85.70.55.60.80|49650|812.100|40|390012|19059819|1.3|350|0||||9899g39ak1f1f26q6t
812|Rillaboom|3|100.125.90.60.70.85|64950||100|458220|26665126|2.3|500|0||||9899099a0bf1f26qkv9duq9b6t
813|Scorbunny|1|50.71.40.40.40.69|40000|814.40|20|342580|14547712|0.3|200|0||||jfdd5zx4a1a663
814|Raboot|1|65.86.60.55.60.94|49650|815.100|40|390012|19059819|1.3|350|0||||0q0r0x6080de117za6jz64
815|Cinderace|1|80.116.75.65.75.119|64950||100|458220|26665126|2.3|500|0||||9za4a57x807za163a7a8k864a2
816|Sobble|2|50.40.40.70.40.70|40000|817.40|20|342580|14547712|0.3|200|0||||1c1k1ech1pgz1i
817|Drizzile|2|65.60.55.95.55.90|49650|818.100|40|390012|19059819|1.3|350|0||||7d1k1e1lchnv1p1i7h
818|Inteleon|2|70.85.65.125.65.120|64950||100|458220|26665126|2.3|500|0||||7d1k1e1lcfch1p1i1v1x1y7h1z
819|Skwovet|0|70.55.55.35.35.25|40000|820.100|40|342580|14547712|0.2|200|0||||733mv23o38673r3b3k
820|Greedent|0|120.95.95.55.75.20|53350||100|407199|20851520|1.2|350|0|0|||653mv26638673r3i3b3x3y3k
821|Rookidee|9|38.47.35.33.35.57|40000|822.40|20|342580|14547712|0.3|200|0||||412z364432ucak
822|Corvisquire|9|68.67.55.43.55.77|49650|823.100|40|390012|19059819|1.3|350|0||||352z363z443932ak3c
823|Corviknight|9.16|98.87.105.53.85.67|64950||100|458220|26665126|2.3|500|0|9|||3d4236m1403932akh73jhe3c
824|Blipbug|11|25.20.20.25.45.45|40000|825.40|20|342580|14547712|0.3|200|0||||w0fo292b2dp52e
825|Dottler|11.10|50.35.80.50.90.30|49650|826.100|40|390012|19059819|1.3|350|0||||8e292a8g2b2d8j2e2f
826|Orbeetle|11.10|60.45.110.80.120.90|64950||100|458220|26665126|2.3|500|0||||272g292a2b8i2d2e8d2i2f8k
827|Nickit|15|40.28.28.47.52.50|40000|828.100|40|342580|14547712|0.2|200|0||||gggtu4s2ksj0gwgngx
828|Thievul|15|70.58.58.87.92.90|53350||100|407199|20851520|1.2|350|0|15|||rkrlgiizx5j0gwgnx6j1gxgr
829|Gossifleur|3|40.40.60.40.60.10|40000|830.100|40|342580|14547712|0.2|200|0||||98s5090k0df1046q0g
830|Eldegoss|3|60.50.90.80.120.60|53350||100|407199|20851520|1.2|350|0|3|||0h0i02f30dbr046l060ng50g
831|Wooloo|0|42.40.55.40.45.48|40000|832.100|40|342580|14547712|0.2|200|0||||733mv2c11o67683b6h
832|Dubwool|0|72.80.100.60.90.88|53350||100|407199|20851520|1.2|350|0|0|||653mv26638673r3i3b3x3y3k
833|Chewtle|2|50.64.50.38.38.44|40000|834.100|40|342580|14547712|0.2|200|0||||x71d821r1m1f1u1w1q
834|Drednaw|2.12|90.115.90.48.68.74|53350||100|407199|20851520|1.2|350|0|2|||841d829w1m1t1u9t1w869u1q
835|Yamper|4|59.45.50.40.50.26|40000|836.100|40|342580|14547712|0.2|200|0||||4d4e4n4obmqq4rahpa
836|Boltund|4|69.90.60.90.60.121|53350||100|407199|20851520|1.2|350|0|4|||4m4e4n4ojd4qbp4k4s4u4v4w
837|Rolycoly|12|30.40.50.40.50.30|40000|838.40|20|342580|14547712|0.3|200|0||||9kn39mwex89sdk
838|Carkol|12.1|80.60.90.60.70.50|49650|839.100|40|390012|19059819|1.3|350|0||||0q9q9m7x9r9x629t9u
839|Coalossal|12.1|110.80.120.80.90.30|64950||100|458220|26665126|2.3|500|0||||9v9qij0yweq69o63dkdq9u14
840|Applin|3.14|40.40.80.40.40.20|40000|841.100,842.100,1011.40|20|342580|14547712|0.3|200|0||||gax9ekr904eg6l
841|Flapple|3.14|70.110.80.95.60.70|53350||100|407199|20851520|1.2|350|0|3|||989909el0bxaf2eh6qesep6t
842|Appletun|3.14|110.85.80.100.80.30|42800||100|356774|15831585|1.2|350|0|3|||000i02mn0dbr04eo06j4j50g
843|Silicobra|8|52.57.75.35.50.46|40000|844.100|40|342580|14547712|0.2|200|0||||70mk575051b8c8b955
844|Sandaconda|8|72.107.125.65.70.71|53350||100|407199|20851520|1.2|350|0||||4x564z5051b8c854b959555a
845|Cramorant|9.2|70.85.55.85.95.85|42800||100|356774|15831585|0.1|500|0|9|||2y2z361lmofl32ak1iq91q1b
846|Arrokuda|2|41.63.40.40.30.66|40000|847.100|40|342580|14547712|0.2|200|0||||x71d821r1m1f1u1w1q
847|Barraskewda|2|61.123.60.60.50.136|53350||100|407199|20851520|1.2|350|0|2|||1j1d82831m1f1ubk1w861qbl
848|Toxel|4.7|40.38.35.54.35.40|40000|849.100|40|342580|14547712|0.2|200|0||||4d4e4f4gbm4ime0m4w
849|Toxtricity|4.7|75.98.70.114.70.75|53350||100|407199|20851520|1.2|350|0||||4d4e4f6m4h4q4j0mah4u4w0p
850|Sizzlipede|1.11|50.65.45.50.50.45|40000|851.100|40|342580|14547712|0.2|200|0||||9za00x6080612q26a2
851|Centiskorch|1.11|100.115.65.90.90.65|53350||100|407199|20851520|1.2|350|0||||a3dd0x2o7y61622663a82wa2
852|Clobbopus|6|50.68.60.50.50.32|40000|853.100|40|342580|14547712|0.2|200|0||||7q8t8y8z7m917n7p7w
853|Grapploct|6|80.118.90.70.80.42|53350||100|407199|20851520|1.2|350|0|6|||8x8t8y8z90917n927p957v7w
854|Sinistea|13|40.45.45.74.54.50|40000|855.100|40|342580|14547712|0.2|200|0||||auh0awb0b1b2h3ayb3
855|Polteageist|13|60.65.65.134.114.70|53350||100|407199|20851520|1.2|350|0||||b4b5awb0pnb2axaypsb7h4b3
856|Hatenna|10|42.30.45.56.53.39|40000|857.40|20|342580|14547712|0.3|200|0||||87888f8i8j8o8d
857|Hattrem|10|57.40.65.86.73.49|49650|858.100|40|390012|19059819|1.3|350|0||||8e88898g8m8i8j8d8k
858|Hatterene|10.17|57.90.95.136.103.29|64950||100|458220|26665126|2.3|500|0||||8e8889xb8h5l8j5n8d8q8k5o
859|Impidimp|15.17|45.45.30.55.40.50|40000|860.40|20|342580|14547712|0.3|200|0||||gggtgi5lgwxcgn
860|Morgrem|15.17|65.60.45.75.55.70|49650|861.100|40|390012|19059819|1.3|350|0||||5ggh5igij0gwfvgngx
861|Grimmsnarl|15.17|95.120.65.95.75.60|64950||100|458220|26665126|2.3|500|0||||gsghs1ltlpkfgmhlgogpgqhm
862|Obstagoon|15.0|93.90.101.60.81.95|64950||100|458220|26665126|2.3|500|0||||xdghs166lpnjxego3bgpgq3k
863|Perrserker|16|70.110.100.50.60.50|42800||100|356774|15831585|1.2|350|0|16|||ipiqh6m1ajitiuh7m0ivhetc
864|Cursola|13|60.95.50.145.130.30|46150||100|373276|17395396|1.2|350|0||||b4b5awb0pnb2axaypsb7h4b3
865|Sirfetch'd|6|62.135.95.68.82.65|46150||100|373276|17395396|1.2|350|0||||8x8t8y8z90917n927p957v7w
866|Mr. Rime|5.10|80.85.75.110.100.70|46150||100|373276|17395396|2.3|500|0||||cqcrcs8gjccuan8diocwcx8k
867|Runerigus|8.13|58.95.145.50.105.30|42800||100|356774|15831585|1.2|350|0|8|||4x565750nahcc8b9l55955l8
868|Milcery|17|45.40.40.50.61.34|40000|869.100|40|342580|14547712|0.2|200|0||||5g5h5issv76e5s5n5o
869|Alcremie|17|65.60.75.110.121.64|53350||100|407199|20851520|1.2|350|0|17|||5g5h5i5q5r5l5m5nuy5uuz5o
870|Falinks|6|65.100.100.70.60.75|42800||100|356774|15831585|0.1|500|0||3870||8x8t8y8z90917n927p957v7w
871|Pincurchin|4|48.101.95.91.85.15|42800||100|356774|15831585|0.1|500|0|4|||4m4e4n4obm4qbp4k4spb4v4w
872|Snom|5.11|30.25.35.45.30.20|40000|873.100|40|342580|14547712|0.2|200|0||||cqxf29ctjccuan2ecx
873|Frosmoth|5.11|70.65.60.125.90.65|53350||100|407199|20851520|1.2|350|0|5|||cqcrcs2ajcvean2eiocw2fcx
874|Stonjourner|12|100.125.135.20.20.70|42800||100|356774|15831585|0.1|500|0|12|||9vn4c69w9xw29ody9tdt9uo9
875|Eiscue|5|75.80.110.65.90.50|42800||100|356774|15831585|0.1|500|0|5|||igidqle2iiase4aoqonsapqj
876|Indeedee|10.0|60.65.55.105.95.95|42800||100|356774|15831585|0.1|500|0|10|||8e888f5j8hac8j8d6f8q8k6h
877|Morpeko|4.15|58.95.58.70.58.97|42800||100|356774|15831585|0.1|500|0|4|||4mp6qpkdjdt34rgo4tpbgqpa
878|Cufant|16|72.80.49.40.49.40|40000|879.100|40|342580|14547712|0.2|200|0||||ipiqh6xgt6itiuh7he
879|Copperajah|16|122.130.69.80.69.30|53350||100|407199|20851520|1.2|350|0|16|||ipiqh6m1ajitiuh7m0ivhetc
880|Dracozolt|4.14|90.100.90.80.70.75|46150||100|373276|17395396|0.1|500|0||||4mp6qpeljdp94reh4teseppa
881|Arctozolt|4.5|90.100.90.90.80.55|46150||100|373276|17395396|0.1|500|0||||4m4e4ne2bm4qbpao4spbqj4w
882|Dracovish|2.14|90.90.100.70.80.75|46150||100|373276|17395396|0.1|500|0||||841d82el1mxh1ueh1wes1qep
883|Arctovish|2.5|90.90.100.80.90.55|46150||100|373276|17395396|0.1|500|0||||1c1d82e2cfdjgzao1i861qcx
884|Duraludon|16.14|70.95.115.120.50.85|40000|1018.100|40|342580|14547712|0.2|200|0||||xir7xjwivaafageooj
885|Dreepy|14.13|28.60.30.40.30.82|40000|886.40|20|342580|14547712|0.3|200|0||||thejeknaefv4j3
886|Drakloak|14.13|68.80.50.60.50.102|49650|887.100|40|390012|19059819|1.3|350|0||||xkejeknaeqxll3ehep
887|Dragapult|14.13|88.120.75.100.75.142|64950||100|458220|26665126|2.3|500|0||||eiejekj2naeqefehl5esepl8
888|Zacian|17|92.120.115.80.115.138|8500|8888.100|40|135263|2098908|0.2|200|1||||hnhohp5khrhkxmxnxohlxphuvu
889|Zamazenta|6|92.120.115.80.115.138|8500|8889.100|40|135263|2098908|0.2|200|1||||8x8twx8z90wn7n7o927pxqxr7v
890|Eternatus|7.14|140.85.95.145.95.130|8500||100|135263|2098908|0.1|500|1||||07on0jmn6memme050meowmoo0p
891|Kubfu|6|60.90.60.53.50.72|8500|892.100|40|135263|2098908|0.2|200|0||||7q8t8y917n7o7p
892|Urshifu|6.15|100.130.100.63.60.97|8500||100|135263|2098908|1.2|350|1||||8xghwx8zlpkf7n7o7pgo7v7wki
893|Zarude|15.3|105.120.105.70.95.105|49650||100|390012|19059819|0.1|500|1||||gs99i3kd0bkff2kg6qgogq9bki
894|Regieleki|4|80.100.50.100.50.200|8500||100|135263|2098908|0.1|500|1||||4m4e4n4ojd4q4jg14tah4vx1e8
895|Regidrago|14|200.100.50.100.50.80|8500||100|135263|2098908|0.1|500|1||||eiejekelr9oroseneoehoteptj
896|Glastrier|5|100.145.130.65.110.30|8500||100|135263|2098908|0.1|500|1||||igide2ihiiase3e4xsxtxuapxv
897|Spectrier|13|100.65.60.145.80.130|8500||100|135263|2098908|0.1|500|1||||b4b5awb0b1b2xwxxxyxzh4y0y1
898|Calyrex|10.3|100.80.80.80.80.80|8500|8898.100,9898.100|40|135263|2098908|0.2|200|1||||8e99890bbg8jf28o6laa9b8kez
899|Wyrdeer|0.10|103.105.72.105.75.65|46150||100|373276|17395396|1.2|350|0||||sb3mv2r2y27bjnaa6f6gbe6h
900|Kleavor|11.12|70.135.95.45.70.85|46150||100|373276|17395396|1.2|350|0|11|||6u28hw9w2p232q269t2v9u2w
901|Ursaluna|8.0|130.140.105.45.80.50|46150||100|373276|17395396|2.3|500|0||||704y435051b8c8b93b595a3k
902|Basculegion|2.13|120.112.65.80.75.78|53350||100|407199|20851520|1.2|350|0||||841d82tt1m1t1ul51w861ql8
903|Sneasler|6.7|80.130.60.40.80.120|46150||100|373276|17395396|1.2|350|0||||7j8t8y4790bw7n7p2u957w2x
904|Overqwil|15.7|85.115.95.65.65.85|46150||100|373276|17395396|1.2|350|0||||gsghs147lpkcxe2ugogpgq2x
905|Enamorus|17.9|74.115.70.135.80.106|8500|8905.100|40|135263|2098908|0.2|200|1||||5g5he15i172hfv5m5n185vue5o
906|Sprigatito|3|40.61.54.45.45.65|75000|907.40|20|499532|31918779|0.3|200|0||||gas509f1f2f06q
907|Floragato|3|61.80.63.60.63.83|108000|908.100|40|621700|50349990|1.3|350|0||||9899g39ak1f1f26q6t
908|Meowscarada|3.15|76.110.70.81.70.123|160300||100|787928|82487207|2.3|500|0||||989909kd0bf1f26qgo9duqgq6t
909|Fuecoco|1|67.45.59.63.40.36|75000|910.40|20|499532|31918779|0.3|200|0||||0q0r0s120u0v13
910|Crocalor|1|81.55.78.90.58.49|108000|911.100|40|621700|50349990|1.3|350|0||||0q0r0y0z11120u1314
911|Skeledirge|1.13|104.75.100.110.75.66|160300||100|787928|82487207|2.3|500|0||||0q0r5x0y0zb20u13ay191a14b3
912|Quaxly|2|55.65.45.50.45.50|75000|913.40|20|499532|31918779|0.3|200|0||||x71d821f1u1h1w
913|Quaxwell|2|70.85.65.65.60.65|108000|914.100|40|621700|50349990|1.3|350|0||||1j1d82831n1f1u1w1q
914|Quaquaval|2.6|85.120.80.85.75.85|160300||100|787928|82487207|2.3|500|0||||841d828z1maq1u7p1wka861q7w
915|Lechonk|0|54.45.40.35.45.35|75000|916.100|40|499532|31918779|0.2|200|0||||733mv23o38673r3b3k
916|Oinkologne|0|110.100.75.59.80.65|120550||100|664090|57766854|1.2|350|0|0|||653mv26638673r3i3b3x3y3k
917|Tarountula|11|35.41.45.29.40.20|75000|918.100|40|499532|31918779|0.2|200|0||||2r28hw2o2p2c2q262w
918|Spidops|11|60.79.92.52.86.35|120550||100|664090|57766854|1.2|350|0|11|||2r28hw2o2p2c2q26cz2v2wd0
919|Nymble|11|33.46.40.21.25.45|75000|920.100|40|499532|31918779|0.2|200|0||||2r28hw2o2p2c2q262w
920|Lokix|11.15|71.102.78.52.55.92|120550||100|664090|57766854|1.2|350|0|11|||6u28hwkd2p232q26go2vgq2w
921|Pawmi|4|45.50.20.40.25.60|75000|922.40|20|499532|31918779|0.3|200|0||||frp6p7qq4rqr4t
922|Pawmo|4.6|60.75.40.50.40.85|108000|923.100|40|621700|50349990|1.3|350|0||||8x4e4n8zjdqq7n4tpa
923|Pawmot|4.6|70.115.70.70.60.105|160300||100|787928|82487207|2.3|500|0|4|||4mp6qp8zjdt34r7p4tpb7wpa
924|Tandemaus|0|50.50.45.40.45.75|75000|925.100|40|499532|31918779|0.2|200|0||||733mv23o38673r3b3k
925|Maushold|0|74.75.70.65.75.111|120550||100|664090|57766854|1.2|350|0|0|||653mv26638673r3i3b3x3y3k
926|Fidough|17|37.55.70.30.55.65|75000|927.100|40|499532|31918779|0.2|200|0||||hfhghhhi5khjhkhlhm
927|Dachsbun|17|57.80.115.50.80.95|120550||100|664090|57766854|1.2|350|0|17|||hnhohphq5khrhkhshlhtvuhm
928|Smoliv|3.0|41.35.45.58.51.30|75000|929.40|20|499532|31918779|0.3|200|0||||6iy3c9br04dg6l
929|Dolliv|3.0|52.53.60.78.78.33|108000|930.100|40|621700|50349990|1.3|350|0||||650i0a5j0dbr68060g
930|Arboliva|3.0|78.69.90.125.109.39|160300||100|787928|82487207|2.3|500|0||||0h0i025j0dy404066f0n0g6h
931|Squawkabilly|0.9|82.96.51.45.51.92|84650||100|537159|37132432|0.1|500|0|9|||352z363z38393aak3b3j3c3k
932|Nacli|12|55.55.75.35.35.25|75000|933.40|20|499532|31918779|0.3|200|0||||9kn39m9x9o9s9t
933|Naclstack|12|60.60.100.35.65.35|108000|934.100|40|621700|50349990|1.3|350|0||||9v9q9m9w9r9x9o9t9u
934|Garganacl|12|100.100.130.45.90.35|160300||100|787928|82487207|2.3|500|0|12|||9v9q9m9w9xw29ody9tdt9uo9
935|Charcadet|1|40.50.40.50.40.35|75000|936.100,937.100|40|499532|31918779|0.2|200|0||||5w155z0y800ta1qua2
936|Armarouge|1.10|85.60.100.125.80.75|120550||100|664090|57766854|1.2|350|0||||0q0r5x0y8h120u138d19148k
937|Ceruledge|1.13|75.125.80.60.100.85|95950||100|579100|43428609|1.2|350|0||||9zdd0x60na61a163lra8a2l8
938|Tadbulb|4|61.31.41.59.35.45|75000|939.100|40|499532|31918779|0.2|200|0||||4d4e4f4gbm4i4jah4w
939|Bellibolt|4|109.64.91.103.83.45|120550||100|664090|57766854|1.2|350|0|4|||4d4e4f4g4h4i4j4sah4ubq4w
940|Wattrel|4.9|40.40.35.55.40.70|75000|941.100|40|499532|31918779|0.2|200|0||||4d4e4f4gbm2he6184w
941|Kilowattrel|4.9|70.70.60.105.60.125|120550||100|664090|57766854|1.2|350|0|4|||y54e4f3g4h4q4j18ah4u1b4w
942|Maschiff|15|60.78.60.40.51.51|75000|943.100|40|499532|31918779|0.2|200|0||||gsghs1gukekckggogq
943|Mabosstiff|15|80.120.90.60.70.85|120550||100|664090|57766854|1.2|350|0||||gsghs1kdlpkcxekhgogpgqki
944|Shroodle|7.0|40.65.35.40.35.75|75000|945.100|40|499532|31918779|0.2|200|0||||5e4546472l0e3r3b2x
945|Grafaiai|7.0|63.95.65.80.72.110|120550||100|664090|57766854|1.2|350|0|7|||y6y75c472l67c42u3b4b2x3k
946|Bramblin|3.13|40.65.30.45.35.60|75000|947.100|40|499532|31918779|0.2|200|0||||98kq099a0bf1l3l56t
947|Brambleghast|3.13|55.115.70.80.70.90|120550||100|664090|57766854|1.2|350|0|3|||989909tt0bf1f26ql59d6tl8
948|Toedscool|8.3|40.40.35.50.100.70|75000|949.100|40|499532|31918779|0.2|200|0||||mwtlmxtmuwgcmy06mz
949|Toedscruel|8.3|80.70.65.80.120.100|120550||100|664090|57766854|1.2|350|0||||4xn0mx0a515253b906n2mz6t
950|Klawf|12|70.100.115.35.55.75|84650||100|537159|37132432|0.1|500|0|12|||9v9q9m9w9xw29ody9tdt9uo9
951|Capsakid|3|50.62.40.62.40.50|75000|952.100|40|499532|31918779|0.2|200|0||||98s5090k0df1046q0g
952|Scovillain|3.1|65.108.65.108.65.75|120550||100|664090|57766854|1.2|350|0||3952||0099097x0b6o0463060na20g
953|Rellor|11|41.50.60.31.58.30|75000|954.100|40|499532|31918779|0.2|200|0||||2r28hw2o2p2c2q262w
954|Rabsca|11.10|75.50.85.115.100.45|120550||100|664090|57766854|1.2|350|0|11|||27y8292a2b8i2d2e8d2i2f8k
955|Flittle|10|30.35.30.55.30.75|75000|956.100|40|499532|31918779|0.2|200|0||||8e888f8g8h8i8j8d8k
956|Espathra|10|95.60.60.101.60.105|120550||100|664090|57766854|1.2|350|0|10|||8e888f8g8h8i8j8d8p8q8k8r
957|Tinkatink|17.16|50.45.45.35.64.58|75000|958.40|20|499532|31918779|0.3|200|0||||hfhghho1hkm4hl
958|Tinkatuff|17.16|65.55.55.45.82.78|108000|959.100|40|621700|50349990|1.3|350|0||||655h5i665kithkhlhu
959|Tinkaton|17.16|85.75.77.70.105.94|160300||100|787928|82487207|2.3|500|0||||5g5h5iltaj5lhk5nh7htojhm
960|Wiglett|2|10.55.25.35.25.95|75000|961.100|40|499532|31918779|0.2|200|0||||x71d821r1m1f1u1w1q
961|Wugtrio|2|35.100.50.50.70.120|120550||100|664090|57766854|1.2|350|0|2|||1j1d82831m1f1ubk1w861qbl
962|Bombirdier|9.15|70.103.85.60.85.82|84650||100|537159|37132432|0.1|500|0|9|||2y2z36kd403932akgo3jgq3c
963|Finizen|2|70.45.40.45.40.75|75000|964.40|20|499532|31918779|0.3|200|0||||x71d82d67f1f1g1w7h
964|Palafin|2|100.70.72.53.62.100|120550|8964.100|40|664090|57766854|1.3|350|0|2|||1j1d82831m1f1ubk1w861qbl
965|Varoom|16.7|45.70.63.30.45.47|75000|966.100|40|499532|31918779|0.2|200|0||||nziq5cxgt6ithz2uhe
966|Revavroom|16.7|80.119.90.54.67.90|120550||100|664090|57766854|1.2|350|0|16|||nziqir47ajpgiu2uh7ivhe2x
967|Cyclizar|14.0|70.95.65.85.65.121|95950||100|579100|43428609|0.1|500|0||||uhejekj2jlr9oreh6fesep6h
968|Orthworm|16|70.85.145.60.55.65|84650||100|537159|37132432|0.1|500|0|16|||ipiqh6m1ajitiuh7m0ivhetc
969|Glimmet|12.7|48.35.42.105.60.60|75000|970.100|40|499532|31918779|0.2|200|0||||y9lhijdh03yalj0mik
970|Glimmora|12.7|83.55.90.130.81.86|120550||100|664090|57766854|1.2|350|0||3970||dlmtdndhmuvbdp0mdkdqik0p
971|Greavard|13|50.61.60.30.55.34|75000|972.100|40|499532|31918779|0.2|200|0||||nbazvmttvnlql3l5l8
972|Houndstone|13|72.101.100.50.97.68|120550||100|664090|57766854|1.2|350|0|13|||xkazvmlonalql3lrl5lsncl8
973|Flamigo|9.6|82.115.74.75.64.90|95950||100|579100|43428609|0.1|500|0|9|||2y2z363zyb44327pak3j3c7w
974|Cetoddle|5|108.68.45.30.40.43|75000|975.100|40|499532|31918779|0.2|200|0||||e0idqle2iiase4aoqj
975|Cetitan|5|170.113.65.45.55.73|120550||100|664090|57766854|1.2|350|0||||igidqle2iiase4aoqonsapqj
976|Veluza|2.10|90.102.73.78.65.70|84650||100|537159|37132432|0.1|500|0|2|||841d82r21m1t1uaa1w861qbe
977|Dondozo|2|150.100.115.65.65.35|95950||100|579100|43428609|0.1|500|0||||1j1d82831m1f1ubk1w861qbl
978|Tatsugiri|14.2|68.50.60.120.95.82|84650||100|537159|37132432|0.1|500|0||3978||uhycuiydyeyforeo1ij47hj5
979|Annihilape|6.13|110.115.80.50.90.90|95950||100|579100|43428609|2.3|500|0||||7j8twx857mlqyg7pl5957wl8
980|Clodsire|7.8|130.75.60.45.100.20|84650||100|537159|37132432|1.2|350|0|7|||2n5f5c472lb8c42ub94b552x
981|Farigiraf|0.10|120.90.70.110.70.60|95950||100|579100|43428609|1.2|350|0||||jk78h95j1o8i688d6f6g8k6h
982|Dudunsparce|0|125.100.80.85.75.55|95950||100|579100|43428609|1.2|350|0||||653mv26638673r3i3b3x3y3k
983|Kingambit|15.16|100.135.120.60.85.50|160300||100|787928|82487207|2.3|500|0||||gsghs1m1lpyhxeh7gogphegq
984|Great Tusk|8.6|115.131.131.53.53.87|95950||100|579100|43428609|0.1|500|0||||4x5657505191c87pb959557w
985|Scream Tail|17.10|115.65.99.65.115.111|95950||100|579100|43428609|0.1|500|0||||5g5h5iltbg6ehk8dhlhtbe5o
986|Brute Bonnet|3.15|111.127.99.79.99.55|95950||100|579100|43428609|0.1|500|0||||989909kd0bf1f26qgo9dgq6t
987|Flutter Mane|13.17|55.55.55.135.135.135|95950||100|579100|43428609|0.1|500|0||||wcavyiwbb15lpq5nayb75ob3
988|Slither Wing|11.6|85.135.79.85.105.81|95950||100|579100|43428609|0.1|500|0||||2r28hw8z2p2c2q267p2v2w7w
989|Sandy Shocks|4.8|85.81.97.121.85.101|95950||100|579100|43428609|0.1|500|0||||4d4eaetm4h4i4jmvah4u4lyj
990|Iron Treads|8.16|90.112.120.72.70.106|95950||100|579100|43428609|0.1|500|0||||704ymjm151w3c8b9h759he55
991|Iron Bundle|5.2|56.80.114.124.60.136|95950||100|579100|43428609|0.1|500|0||||cqcrcs1ljccuan1iiocw7hcx
992|Iron Hands|6.4|154.140.108.50.68.50|95950||100|579100|43428609|0.1|500|0||||8x8t8y4o907t7n7p4t957wpa
993|Iron Jugulis|15.9|94.80.86.122.80.108|95950||100|579100|43428609|0.1|500|0||||rkrlgi3ggkglgwgn18j1gx1b
994|Iron Moth|1.7|80.70.60.140.110.110|95950||100|579100|43428609|0.1|500|0||||0q0r5x0y0z6z0u130m19140p
995|Iron Thorns|12.4|100.134.110.70.84.72|95950||100|579100|43428609|0.1|500|0||||9v9q9m4o9xq69o9t4tdt9upa
996|Frigibax|14.5|65.75.45.35.45.55|75000|997.40|20|499532|31918779|0.3|200|0||||thejekiiefe3j3
997|Arctibax|14.5|90.95.66.45.65.62|108000|998.100|40|621700|50349990|1.3|350|0||||igejeke2eqxlasehep
998|Baxcalibur|14.5|115.145.92.75.86.87|160300||100|787928|82487207|2.3|500|0||3998||eiejekj2ykeqefaoehesepqj
999|Gimmighoul|13|45.30.70.75.70.10|75000|1000.100|40|499532|31918779|0.2|200|0||||auh0awb0b1b2h3ayb3
1000|Gholdengo|16.13|87.60.95.133.91.84|120550||100|664090|57766854|1.2|350|0||||ylymogaiynafyoayoivlojb3
1001|Wo-Chien|15.3|85.85.100.95.135.70|10000||100|149117|2571696|0.1|500|1||||gs0igikd0dgwkgf0go06gqg5gr
1002|Chien-Pao|15.5|80.120.80.90.65.135|10000||100|149117|2571696|0.1|500|1||||gsidi3kdihkfaskgaogogqapki
1003|Ting-Lu|15.8|155.110.125.55.80.45|10000||100|149117|2571696|0.1|500|1||||gs70i3kd51b8kfkgb9gogq5aki
1004|Chi-Yu|15.1|55.80.80.135.120.100|10000||100|149117|2571696|0.1|500|1||||rk0rgiiz0z12gwsz13gnf7gxgr
1005|Roaring Moon|14.15|105.139.71.55.101.119|95950||100|579100|43428609|0.1|500|0||||eiejekkdmlypefehgoesgqep
1006|Iron Valiant|17.6|74.130.90.120.60.116|95950||100|579100|43428609|0.1|500|0||||5g5h5i8z5k6ehk7p5nht7w5o
1007|Koraidon|6.14|100.135.115.85.100.135|10000||100|149117|2571696|0.1|500|1||||8xejwx8zeqef7n7o7peh7v7wtj
1008|Miraidon|4.14|100.85.100.135.115.135|10000||100|149117|2571696|0.1|500|1||||4donaemn4gem4je6eoahbqoo4w
1009|Walking Wake|2.14|99.83.91.125.83.109|10000||100|149117|2571696|0.1|500|1||||7don1emn1lem1pgzeo1i7h1zoo
1010|Iron Leaves|3.10|90.130.88.70.108.104|10000||100|149117|2571696|0.1|500|1||||98o5g39abgwjf2f06qaa9b6tez
1011|Dipplin|3.14|80.80.110.95.80.40|75000|1019.100|40|499532|31918779|1.3|350|0||||0hon0abrem0feo
1012|Poltchageist|3.13|40.45.45.74.54.50|75000|1013.100|40|499532|31918779|0.2|200|0||||0h6jaw0a0dbr0fay0g
1013|Sinistcha|3.13|71.60.106.121.80.70|120550||100|664090|57766854|1.2|350|0||||0h0i02b00dyq04ay060n0gb3
1014|Okidogi|7.6|88.128.115.58.86.80|10000||100|149117|2571696|0.1|500|1||||2n8t5c47900ewn4a7p2u7v4c2x
1015|Munkidori|7.10|88.75.66.130.90.106|10000||100|149117|2571696|0.1|500|1||||07880j6m8h8jme050m8dwm8r0p
1016|Fezandipiti|7.17|88.91.82.70.125.99|10000||100|149117|2571696|0.1|500|1||||2nho5c475k0e4ahk2uhlvu4c2x
1017|Ogerpon|3|80.120.84.60.96.110|10000|9017.100,8017.100,12017.100|40|149117|2571696|0.2|200|1||||9899g39a0b97f2f06qkvrr9b6t
1018|Archaludon|16.14|90.105.130.125.65.85|120550||100|664090|57766854|1.2|350|0||||yrysogmnp1q4yoeooij4ojj5
1019|Hydrapple|3.14|106.80.110.120.80.44|120550||100|664090|57766854|2.3|500|0||||000i02mn0dy404eo06j4j50g
1020|Gouging Fire|1.14|105.115.121.65.93.91|10000||100|149117|2571696|0.1|500|1||||a3ej0x7xeqef62a663eh64a2tj
1021|Raging Bolt|4.14|125.73.91.137.89.75|10000||100|149117|2571696|0.1|500|1||||4donaemn4gem4je6eoahbqoo4w
1022|Iron Boulder|12.10|90.120.80.68.108.124|10000||100|149117|2571696|0.1|500|1||||9vo59m9wbgwj9o9saa9t9uo9ez
1023|Iron Crown|16.10|90.72.100.122.108.98|10000||100|149117|2571696|0.1|500|1||||88wvogai8haf8jraww8doj8rws
1024|Terapagos|0|90.65.85.65.85.60|10000||100|149117|2571696|0.1|500|1||||653m43661o7568dg6f3bd53y6h
1025|Pecharunt|7.13|88.88.160.88.88.88|108000||100|621700|50349990|0.1|500|1||||2naz5c47b1b29g050ml5nc4c0p
1479|Mow Rotom|4.3|50.65.107.105.107.86|1750||100|52402|291083|1.2|350|0||||4d4e4f0a4h4q4j06ah4u0g4w
2001|Brave Blastoise|2|79.83.100.85.105.78|150||100|18000|13508|0.1|500|0||||1c1k1e1r1s1t1u1v1w1x1y1q1z
2002|Tribal Feraligatr|2|85.105.100.79.83.78|150||100|18000|13508|0.1|500|0||||f9fa82d9fb1f1ubk1w86fc1qbl
2003|Ancient Meganium|3|80.82.100.83.100.80|150||100|18000|13508|0.1|500|0||||0h0i96f3f4f5976lf60n0o9b0g
2004|Brave Venusaur|3.7|80.82.83.100.100.80|150||100|18000|13508|0.1|500|0||||0h0i0j0k0d0l040m060n0o0g0p
2005|War Heracross|11.6|80.125.75.40.95.85|150||100|60000|13508|0.1|500|0||||2r28h5hx7m232q7pi12v2w7w
2006|Furious Scyther|11.9|70.110.80.55.80.105|150||100|60000|13508|0.1|500|0||||2r282k2o2p2c3234cp
2007|Enigmatic Girafarig|0.10|70.80.65.90.65.85|150||100|60000|13508|0.1|500|0||||657843661o758jaa6h
2008|Charged Raichu|4|60.90.55.90.80.110|150||100|18000|13508|0.1|500|0||||4m4e4n4o4p4q4r4s4t4u4v4w
2009|Furious Ampharos|4|90.75.85.115.90.55|150||100|18000|13508|0.1|500|0||||4d4eaeg24h4qbp4sah4ubq4w
2010|Magnetic Electabuzz|4|65.83.57.95.85.105|150||100|60000|13508|0.1|500|0||||4d4e4f4g4h4i4j4k4l
2011|Ancient Dragonair|14|61.84.65.70.70.70|150||100|32500|13508|0.1|500|0||||eiejekel1oemeneoep
2012|Evil Cloyster|2.5|50.95.180.85.45.70|150||100|10200|13508|0.1|500|0||||1c1k1ear1masatao1i1x7hap
2013|Freezing Dewgong|2.5|90.70.80.70.95.70|150||100|12000|13508|0.1|500|0|2|||1j1d1e1l1m1fanao1i1x7hap
2014|Psy Jynx|5.10|65.50.35.115.95.95|150||100|60000|13508|0.1|500|0|5|||cqcrcsct8mcuancv8dcwcx8k
2015|Heavy Piloswine|5.8|100.100.80.60.60.50|150||100|11000|13508|0.1|500|0||||igidcsihiib8c8aoap
2016|Milch-Miltank|0|95.80.105.40.70.100|150||100|60000|13508|0.1|500|0|0|||3sc0ji7ad23qjj3i3w3x3y3k
2017|Roll Donphan|8|90.120.120.60.60.50|150||100|13000|13508|0.1|500|0|8|||4xc5577251525354b95955j6
2018|Furious Sandslash|8|75.100.110.45.55.65|150||100|11000|13508|0.1|500|0|8|||4x565750515253545859555a
2019|Hard Golem|12.8|80.120.130.55.65.45|150||100|15000|13508|0.1|500|0|12|||9v9l9m9w9x529s549t9y559u
2020|Brute Rhydon|8.12|105.130.120.45.45.40|150||100|13000|13508|0.1|500|0||||9v9q575051b8c8b95a
2021|Brave Charizard|1.9|78.84.78.109.85.100|150||100|18000|13508|0.1|500|0||||0q15160y17120u1318191a141b
2022|Enraged Typhlosion|1|78.84.78.109.85.100|150||100|18000|13508|0.1|500|0||||5w155x0y110t0u130w191af714
2023|Brave Nidoking|7.8|81.102.77.85.75.85|150||100|12250|13508|0.1|500|0||||2n4546502l0e4a2u584b5a4c
2024|Brave Nidoqueen|7.8|90.92.87.75.85.76|150||100|12250|13508|0.1|500|0||||4x565750510e53542u59552x
2025|Dark Crobat|7.9|85.90.80.70.80.130|150||100|29000|13508|0.1|500|0||||2y2z36372l3932er493j3c2x
2026|Trickmaster Gengar|13.7|60.65.60.130.75.110|150||100|18000|13508|0.1|500|0||||b4b5awb6b1b25d0mayb70pb3
2027|Banshee Misdreavus|13|60.60.60.85.85.85|150||100|100000|13508|0.1|500|0||||auh0h1b6b1h2h3ayh4
2028|Taekwondo Hitmonchan|6|50.105.79.35.110.76|150||100|32750|13508|0.1|500|0|6|||8x8t7l85bvbybz927p957v7w
2029|Taekwondo Hitmonlee|6|50.120.53.35.110.87|150||100|32750|13508|0.1|500|0|6|||7qbtbu85bvbwbx927p957v7w
2030|Taekwondo Hitmontop|6|50.95.95.35.110.70|150||100|32750|13508|0.1|500|0|6|||8x8t7l857m7tbx927p957v7w
2031|Brave Arcanine|1|90.110.80.100.80.95|150||100|29250|13508|0.1|500|0||||0q155z0y806162630w196414
2032|Furious Magmar|1|65.95.57.100.85.93|150||100|60000|13508|0.1|500|0||||0q0r0x601112a61314
2033|Ancient Pupitar|12.8|70.84.70.65.70.51|150||100|32500|13508|0.1|500|0||||9v9q9m9r51b89s9t9u
2034|Brave Steelix|16.8|75.85.200.55.65.30|150||100|55000|13508|0.1|500|0||||704y4z50hd52c754h759he55
2035|Furious Wigglytuff|0.17|140.70.45.85.50.45|150||100|18000|13508|0.1|500|0|0|||696a6b6c6d6e685t6f6g5o6h
2036|Ancient Xatu|10.9|65.75.70.95.70.95|150||100|13000|13508|0.1|500|0|10|||8e888fg0178i8j8d188q1b8k
2037|Brave Alakazam|10|55.50.45.135.95.120|150||100|15800|13508|0.1|500|0||||8e888l8g8m8n8o8d8p8q8k8r
2038|Ancient Hypno|10|85.73.70.73.115.67|150||100|11000|13508|0.1|500|0|10|||8e888fbfbgbh8j8daabi8kbj
2039|Furious Gyarados|2.9|95.125.79.60.100.81|150||100|27500|13508|0.1|500|0||||841d82d7d81t1u341w861q3c
2040|Brave Mantine|2.9|85.40.70.80.140.70|150||100|60000|13508|0.1|500|0|2|||il1k1e1l7fchfm181i1x1z1b
2041|Ancient Pinsir|11|65.125.100.55.70.85|150||100|40000|13508|0.1|500|0||||2r282k2ocy232426cz2v2wd0
2042|Brave Clefable|17|95.70.73.95.90.60|150||100|18000|13508|0.1|500|0||||5p5h5i5q5r5l5s5t5n5u5v5o
2043|Ancient Granbull|17|90.120.75.60.60.45|150||100|12500|13508|0.1|500|0|17|||hnhohphq5khrhkhshlhthuhm
2044|Furious Skarmory|16.9|65.80.140.40.70.70|150||100|60000|13508|0.1|500|0||||ipiqirisajitiu34h7ivhe3c
2045|Brave Noctowl|0.9|100.50.50.86.96.70|150||100|11500|13508|0.1|500|0|9|||fifj3f5j172hfm186ffn1bca
2046|Furious Pidgeot|0.9|83.80.75.70.70.101|150||100|11500|13508|0.1|500|0||||3d3e3f3g382h3h3i183j1b3k
2047|Ancient Marowak|8|60.80.110.50.80.45|150||100|11000|13508|0.1|500|0|8|||4x56577251525354b959555a
2048|Brave Tyranitar|12.15|100.134.110.95.100.61|150||100|62500|13508|0.1|500|0||||9vdudvjv9xg7jwjxdydt9ugq
2049|Brave Aerodactyl|12.9|80.105.65.60.75.130|150||100|55000|13508|0.1|500|0||||9vdudvdw9xdx3234dydt9u3c
2050|Furious Scizor|11.16|70.130.100.55.80.65|150||100|110000|13508|0.1|500|0||||hv28hwhx2shyhz26h72vhe2w
2051|Ancient Dragonite|14.9|91.134.95.100.100.80|150||100|62500|13508|0.1|500|0||||eiejedel31eqegerehesep3c
2052|Furious Whimsicott|3.17|60.67.85.77.75.116|150||100|36500|13508|0.1|500|0|3|||980109ngstf104hl060n9b5o
2053|Magma Magcargo|1.12|60.50.120.90.80.30|150||100|11000|13508|0.1|500|0|1|||0q0r0sdh11120v13dk1914dr
2054|Toxic Toxicroak|7.6|83.106.65.86.65.85|150||100|36500|13508|0.1|500|0|7|||2n5f5c47900e4a922u4b7w4c
2055|Psy Exeggutor|3.10|95.95.85.125.75.55|150||100|10000|13508|0.1|500|0||||0h0ibs0a8hbr0f8d060n8k0g
2056|Banshee Mismagius|13|60.60.60.105.105.105|150||100|36500|13508|0.1|500|0|13|||prb5awb0pnb2axaypsb7ptb3
2057|Freezing Aurorus|12.5|123.77.72.99.92.58|150||100|29000|13508|0.1|500|0||||dlvfdnctmuvgdpdkiodqoedr
2058|War Scrafty|15.6|65.90.115.45.115.58|150||100|36500|13508|0.1|500|0||||7j7k7lsvswkc8wqnsx95gq7w
3003|Mega Venusaur|3.7|80.100.123.122.120.80|80||100|18000|3848||500|0|||Venusaurite|0h0i0j0k0d0l040m060n0o0g0p
3006|Mega Charizard Y|1.9|78.104.78.159.115.100|80||100|18000|3848||500|0|||Charizardite Y|0q15160y17120u1318191a141b
3009|Mega Blastoise|2|79.103.120.135.115.78|80||100|18000|3848||500|0|||Blastoisinite|1c1k1ecncf7g1g1i1v1x1y7h1z
3015|Mega Beedrill|11.7|65.150.40.15.80.145|30||100|2000|548||500|0|||Beedrillite|2r282k2o2s0e2t262u2v2w2x
3018|Mega Pidgeot|0.9|83.80.80.135.80.121|80||100|11500|3848||500|0|||Pidgeotite|fifj3fc1172hfm186fq9c21b
3026|Mega Raichu Y|4|60.100.55.160.80.130|80||100|18000|3848||500|0|||Raichunite Y|4d4edc4g4h4qg1jqah4ubq4w
3036|Mega Clefable|17.9|95.80.93.135.110.70|80||100|18000|3848||500|0|||Clefablite|5g5h5iq8v76e5s5n185u1b5o
3065|Mega Alakazam|10|55.50.65.175.105.150|100||100|15800|6008||500|0|||Alakazite|8e88898g8m8neu8d8p8q8k8r
3071|Mega Victreebel|3.7|80.125.85.135.95.70|60||100|12000|2168||500|0|||Victreebelite|980ibs6mqif1970m6q0n6t0p
3080|Mega Slowbro|2.10|95.75.180.130.80.30|60||100|8000|2168||350|0|||Slowbronite|1c9e1e1l8mnvgz8d1i1x7h8k
3094|Mega Gengar|13.7|60.65.80.170.95.130|100||100|18000|6008||500|0|||Gengarite|b4b5awb6b1b25d0mayb70pb3
3115|Mega Kangaskhan|0|105.125.100.60.100.100|80||100|60000|3848||500|0|||Kangaskhanite|65c0v27as03q3r3i3b3x3y3k
3121|Mega Starmie|2.10|60.140.105.130.105.120|80||100|10000|3848||350|0|||Starminite|7dammfd7abnvgz1iaa867hbe
3127|Mega Pinsir|11.9|65.155.120.65.90.105|100||100|40000|6008||500|0|||Pinsirite|2r28362o2shy2q26342vd0al
3130|Mega Gyarados|2.15|95.155.109.70.130.81|100||100|27500|6008||350|0|||Gyaradosite|841d82jv1m1f1ugo1w861qki
3142|Mega Aerodactyl|12.9|80.135.85.70.95.150|100||100|9409|6008||500|0|||Aerodactylite|9vduc69w9x399sak9tdt9u3c
3149|Mega Dragonite|14.9|91.124.115.145.125.100|100||100|62500|6008||500|0|||Dragonitite|omonviyd17emos18ehesj51b
3150|Mega Mewtwo Y|10|106.150.70.194.120.140|150||100|12000|6008||500|1|||Mewtwonite Y|8e88898g8m8aeteu8d8pk28k8r
3154|Mega Meganium|3.17|80.92.115.143.115.80|80||100|18000|3848||500|0|||Meganiumite|000i5i0k0dyq045n060n0o5v0g
3160|Mega Feraligatr|2.14|85.160.125.89.93.78|80||100|18000|3848||500|0|||Feraligite|x71d82831meqateh1w86es1qep
3181|Mega Ampharos|4.14|90.95.105.165.110.45|80||100|18000|3848||500|0|||Ampharosite|4d4edcmn4h4qe6eoahj4j54w
3208|Mega Steelix|16.8|75.125.230.55.95.30|100||100|55000|6008||350|0|||Steelixite|nziqly50t6pgiub9h7ivhe55
3212|Mega Scizor|11.16|70.150.140.65.100.75|100||100|110000|6008||350|0|||Scizorite|hv28hwhx2shyhz26h72vhe2w
3214|Mega Heracross|11.6|80.185.115.40.105.75|100||100|60000|6008||500|0|||Heracronite|2r28h5hx7m232q7pi12v2w7w
3227|Mega Skarmory|16.9|65.140.110.40.100.110|100||100|60000|6008||500|0|||Skarmorite|ipiqirisajitiu34h7ivhe3c
3229|Mega Houndoom|15.1|75.90.90.140.90.115|100||100|13500|6008||350|0|||Houndoominite|ixytgi0yyuj0s3gn0wj1gx14
3248|Mega Tyranitar|12.15|100.164.150.95.120.71|100||100|62500|6008||500|0|||Tyranitarite|9vdudvjv9xg7jwjxdydt9ugq
3254|Mega Sceptile|3.14|70.110.75.145.85.145|80||100|18000|3848||500|0|||Sceptilite|0h6j020k0dem04eo060nj4j50g
3257|Mega Blaziken|1.6|80.160.80.130.80.100|80||100|18000|3848||500|0|||Blazikenite|9zdd5zk57m7za163k7a8k8647v
3260|Mega Swampert|2.8|100.150.110.95.110.70|80||100|18000|3848||500|0|||Swampertite|84k9711rfb1f1u541wka86551q
3282|Mega Gardevoir|10.17|68.85.65.165.135.100|100||100|120000|6008||500|0|||Gardevoirite|8e88898g8hkufv5n8d8q8k5o
3302|Mega Sableye|15.13|50.85.125.85.115.20|60||100|12000|2168||500|0|||Sablenite|gsghgib6gvj0gmgnl5j1l8gr
3303|Mega Mawile|16.17|50.105.125.55.95.50|80||100|18000|3848||500|0|||Mawilite|nziqlym15kithzhlm0ivhehm
3306|Mega Aggron|16|70.140.230.60.80.50|100||100|120000|6008||500|0|||Aggronite|ipiqh6t9ajitiuh7m0ivhetc
3308|Mega Medicham|6.10|60.100.85.80.85.100|80||100|18000|3848||500|0|||Medichamite|7jm77rldbbbw8w92aa95be7w
3310|Mega Manectric|4|70.75.80.135.80.135|80||100|18000|3848||500|0|||Manectite|4d4edc4gbm4ibpjqah4ubq4w
3319|Mega Sharpedo|2.15|70.140.70.110.65.105|700||100|30240|92596||500|0|||Sharpedonite|841d821rkexhatgo1w861qgq
3323|Mega Camerupt|1.8|70.120.100.145.105.20|80||100|18000|3848||500|0|||Cameruptite|5w15mx0y105yjhmv0w19mz14
3334|Mega Altaria|14.17|75.110.110.110.105.80|80||100|18000|3848||500|0|||Altarianite|eionekmn5keqor5nehj4ep5v
3354|Mega Banette|13|64.165.75.93.83.75|80||100|18000|3848||500|0|||Banettite|nbazvmlonalqrflrl5lsncl8
3358|Mega Chimecho|10.16|75.50.110.135.120.65|700||100|30240|92596||500|0|||Chimechite|8e88898g8mafetoi8p8qoj8k
3359|Mega Absol|15|65.150.60.115.60.115|100||100|120000|6008||500|0|||Absolite|gsghs1gukeyvgmkhgogpgqki
3362|Mega Glalie|5|80.120.80.120.80.100|80||100|18000|3848||500|0|||Glalitite|qkidcsobjcasanaoionsapoe
3373|Mega Salamence|14.9|95.145.130.120.90.120|600||100|27569|76368||500|0|||Salamencite|eiejnxj2nyeqeg34ehesep3c
3376|Mega Metagross|16.10|80.145.150.105.110.110|600||100|27569|76368||500|0|||Metagrossite|o4o5o6m1bga9o7h7aabihebe
3380|Mega Latias|14.10|80.100.120.140.150.110|500||100|24712|60804||500|1|||Latiasite|om88onmn8hem8jeneo8dj58k8r
3381|Mega Latios|14.10|80.130.100.160.120.110|500||100|24712|60804||500|1|||Latiosite|om88onmn8hem8jeneo8dj58k8r
3382|Primal Kyogre|2|100.150.90.180.160.90|500||100|24712|60804||500|1|||Blue Orb|1c1k1ed67fnv1ggz1i1y7h1zju
3383|Primal Groudon|8.1|100.180.160.150.90.90|500||100|24712|60804||500|1|||Red Orb|4xa3yw508052c7a654b96455a2
3384|Mega Rayquaza|14.9|105.180.100.180.100.115|500||100|24712|60804||500|1|||Jade Orb|ei2zekmn1739oroseoakj53cuf
3398|Mega Staraptor|6.9|85.140.100.60.90.110|3000||100|72410|570980||500|0|||Staraptite|8x8t8y3z90bw7n7pak953c7w
3428|Mega Lopunny|0.6|65.136.94.54.96.135|100||100|18000|6008||350|0|||Lopunnite|cb3mv28z38uu3r7p3b3x7w3k
3445|Mega Garchomp|14.8|108.170.115.120.95.92|3000||100|72410|570980||500|0|||Garchompite|eiejnxj251eqeg54ehes55ep
3448|Mega Lucario|6.16|70.145.88.140.70.112|80||100|18000|3848||350|0|||Lucarionite|qem57lyx7myy7o7ph795he7w
3460|Mega Abomasnow|3.5|90.132.105.132.105.30|3000||100|72410|570980||350|0|||Abomasite|0hkq96e20dbr04iokv9dg5qj
3475|Mega Gallade|10.6|68.165.95.65.115.110|1500||100|47773|240068||500|0|||Galladite|r1o5o6r27mr3r47paabibe7w
3478|Mega Froslass|5.13|70.80.70.140.100.120|1250||100|42823|191142||350|0|||Froslassite|cqcrcsctjcb2anayiocwh4oe
3485|Mega Heatran|1.16|91.120.106.175.141.67|1000||100|37456|144617||500|1|||Heatranite|0qr7e90yrbafrc0v0woiojok14
3491|Mega Darkrai|15|70.120.130.165.130.85|2000||100|56773|343959||500|1|||Darkranite|rkrlgiizrmj0gwrngnroyzgxgr
3500|Mega Emboar|1.6|110.148.75.110.110.75|8000||100|130431|1945728||500|0|||Emboarite|a3dd5zk5807trujz7ua8k8a27w
3530|Mega Excadrill|8.16|110.165.100.65.65.103|8000||100|130431|1945728||350|0|||Excadrite|4x56ly5051b85354h759he55
3531|Mega Audino|0.17|103.60.126.80.126.50|6000||100|109753|1358028||500|0|||Audinite|69z05i5jsdlc685n6f6g5o6h
3545|Mega Scolipede|11.7|60.140.149.75.99.62|8000||100|130431|1945728||500|0|||Scolipite|hv2822hx2l232q262u2v2w2x
3560|Mega Scrafty|15.6|65.130.135.55.135.68|8000||100|130431|1945728||350|0|||Scraftinite|xdghs18zlpkcxe7pgogpgq7w
3604|Mega Eelektross|4|85.145.80.135.90.80|8000||100|130431|1945728||500|0|||Eelektrossite|4dp6p7p84h4qbp4tahpb4v4w
3609|Mega Chandelure|13.1|60.75.110.175.110.90|8000||100|130431|1945728||500|0|||Chandelurite|0q0r0sqtb15yrcay0w1914b3
3623|Mega Golurk|8.13|89.159.105.70.105.55|8000||100|130431|1945728||350|0|||Golurkite|4x565750nab8c8b9l55955l8
3652|Mega Chesnaught|3.6|88.137.172.74.115.44|20000||100|226019|6116559||500|0|||Chesnaughtite|98kqg38zk1f1977p6q9duq7w6t
3655|Mega Delphox|1.10|75.69.72.159.125.134|20000||100|226019|6116559||500|0|||Delphoxite|5w0r5x0y11ur0u8d0w191a148k
3658|Mega Greninja|2.15|72.125.77.133.81.142|20000||100|226019|6116559||500|0|||Greninjite|7d9egi1r1s1tat1igo1x1y1qgx
3668|Mega Pyroar|1.0|86.88.92.129.86.126|20000||100|226019|6116559||350|0|||Pyroarite|0q0r0sqt1o0t0u0w6f19146h
3670|Mega Floette|17|74.85.87.155.148.102|70||100|8000|2948||350|0|||Floettite|5g5h5i5q5r5l5m5nuy5u5v5o
3678|Mega Meowstic|10|74.48.76.143.101.124|20000||100|226019|6116559||350|0|||Meowsticite|8e888f8g8h8i8j8d8p8q8k8r
3687|Mega Malamar|15.10|86.102.88.98.120.88|20000||100|226019|6116559||350|0|||Malamarite|ggghi3z18mj0s38dgogpgxbe
3689|Mega Barbaracle|12.6|72.140.130.64.106.88|20000||100|226019|6116559||350|0|||Barbaracite|9kn49m8z9xq69o7p9tdt9u7v
3691|Mega Dragalge|7.14|65.85.105.132.163.44|100||100|18000|6008||350|0|||Dragalgite|07v96k6mvavbme0meoj4j50p
3701|Mega Hawlucha|6.9|78.137.100.74.93.118|15000||100|190187|4269075||500|0|||Hawluchanite|352z7r3zvh393234sxu03c7w
3718|Mega Zygarde|14.8|216.70.91.216.85.100|21200||100|234060|6578691||500|1|||Zygardite|mwuhviyduwz2oroseomvmzj5tp
3719|Mega Diancie|12.17|50.160.110.160.110.110|20000||100|226019|6116559||500|1|||Diancite|9v5h9mdhst9o5s9shldkikvuhm
3740|Mega Crabominable|6.5|97.157.122.62.107.33|30450||100|290857|10344365||350|0|||Crabominite|7j8t8ye2907t7n7pao95qj7w
3768|Mega Golisopod|11.16|75.150.175.70.120.40|30450||100|290857|10344365||350|0|||Golisopite|20z32k2oaj2c2q26h72vhe2w
3780|Mega Drampa|0.14|78.85.110.160.116.36|26150||100|265466|8551835||500|0|||Drampanite|jk78h9c11oem68eo6fj4j56h
3801|Mega Magearna|16.17|80.125.115.170.115.95|28950||100|282173|9711368||500|1|||Magearnite|5hwvogai5l6eafra5noioj5v5o
3807|Mega Zeraora|4|88.157.75.147.80.153|28950||100|282173|9711368||500|1|||Zeraorite|4m4e4n4ojdwzx0bp4s4t4vx14w
3870|Mega Falinks|6|65.135.135.70.65.100|42800||100|356774|15831585||500|0|||Falinksite|8x8t8y8z90917n927p957v7w
3952|Mega Scovillain|3.1|65.138.85.138.85.75|120550||100|664090|57766854||350|0|||Scovillainite|0099097x0b6o0463060na20g
3970|Mega Glimmora|12.7|83.90.105.150.96.101|120550||100|664090|57766854||350|0|||Glimmoranite|dlmtdndhmuvbdp0mdkdqik0p
3978|Mega Tatsugiri|14.2|68.65.90.135.125.92|84650||100|537159|37132432||500|0|||Tatsugirinite|uhycuiydyeyforeo1ij47hj5
3998|Mega Baxcalibur|14.5|115.175.117.105.101.87|160300||100|787928|82487207||500|0|||Baxcalibrite|eiejekj2ykeqefaoehesepqj
4019|Alolan Rattata|15.0|30.56.35.25.35.72|25000|4020.100|40|258399|8084343|0.2|200|0||||gsghs1gukekc3r3bgq
4020|Alolan Raticate|15.0|75.71.70.40.80.77|30450||100|290857|10344365|1.2|350|0|15|||gsghs166lpi5xego3bgpgq3k
4026|Alolan Raichu|4.10|60.85.50.95.85.110|35150||100|317016|12377313|2.3|500|0|4|||4dp64f8gfspl4r8d4t4u8kpa
4027|Alolan Sandshrew|5.16|50.75.90.10.35.40|25000|4028.100|40|258399|8084343|0.2|200|0||||e0idqle2iiasiuh7qj
4028|Alolan Sandslash|5.16|75.100.120.25.65.65|30450||100|290857|10344365|1.2|350|0|5|||z4z5iem1nonpr6aoh7nsheqj
4037|Alolan Vulpix|5|38.41.40.50.65.65|25000|4038.100|40|258399|8084343|0.2|200|0||||cqcrcsctjccuaniocx
4038|Alolan Ninetales|5.17|73.67.75.81.100.109|30450||100|290857|10344365|1.2|350|0||||cqcrz6z7jc5lan5niocwcx5o
4050|Alolan Diglett|8.16|10.55.30.35.45.90|25000|4051.100|40|258399|8084343|0.2|200|0||||70mk575051b8iuh755
4051|Alolan Dugtrio|8.16|35.100.60.50.70.110|30450||100|290857|10344365|1.2|350|0|8|||704ymjm15152c8b9h759he55
4052|Alolan Meowth|15|40.35.35.50.40.90|25000|4053.100|40|258399|8084343|0.2|200|0||||gggtu4s2ksj0gwgngx
4053|Alolan Persian|15|65.60.60.75.65.115|30450||100|290857|10344365|1.2|350|0|15|||rkrlgiizx5j0gwgnx6j1gxgr
4074|Alolan Geodude|12.4|40.80.100.30.30.20|25000|4075.40|20|258399|8084343|0.3|200|0||||9kn49mjd9oje9p
4075|Alolan Graveler|12.4|55.95.115.45.45.35|28950|4076.100|40|282173|9711368|1.3|350|0||||4m9q9m4o9r9x4r9t9u
4076|Alolan Golem|12.4|80.120.130.55.65.45|35150||100|317016|12377313|2.3|500|0|12|||9v9l9m9w9xqq9s4t9t9ypa9u
4088|Alolan Grimer|7.15|80.80.50.40.50.25|25000|4089.100|40|258399|8084343|0.2|200|0||||5e5fs1472l0e2mgo2x
4089|Alolan Muk|7.15|105.105.75.65.100.50|30450||100|290857|10344365|1.2|350|0|7|||y6y75c472lkcc42ugo4bgq2x
4103|Alolan Exeggutor|3.14|95.105.85.125.75.45|30450||100|290857|10344365|1.2|350|0||||000i02mn0dy404eo06j4j50g
4105|Alolan Marowak|1.13|60.80.110.50.80.45|30450||100|290857|10344365|1.2|350|0|1|||a3a4a57xnas66263l5a8a2l8
5052|Galarian Meowth|16|50.65.55.40.40.40|40000|863.100|40|342580|14547712|0.2|200|0||||ipiqh6xgt6itiuh7he
5077|Galarian Ponyta|10|50.85.55.65.65.90|40000|5078.100|40|342580|14547712|0.2|200|0||||nkbao6bfbgq0o3aabe
5078|Galarian Rapidash|10.17|65.100.70.80.80.105|53350||100|407199|20851520|1.2|350|0|10|||r1o5z8ltbgbhwjhlaabibehm
5079|Galarian Slowpoke|10|90.65.65.40.40.15|40000|5080.100,5199.100|40|342580|14547712|0.2|200|0||||nkbao6bfbgq0o3aabe
5080|Galarian Slowbro|7.10|95.100.95.100.70.30|53350||100|407199|20851520|1.2|350|0|7|||z9v95c472l0eza8d2uw4be0p
5083|Galarian Farfetch'd|6|52.95.55.58.62.55|40000|865.100|40|342580|14547712|0.2|200|0||||7q8t8y8z7m917n7p7w
5110|Galarian Weezing|7.17|65.90.120.85.70.60|53350||100|407199|20851520|1.2|350|0|7|||07085cc32l0ehk5n2uw4hm0p
5122|Galarian Mr. Mime|5.10|50.65.65.90.90.100|49650|866.100|40|390012|19059819|1.3|350|0||||8enucs8gjcan8jiocx
5144|Galarian Articuno|10.9|90.85.85.125.100.95|64950||100|458220|26665126|0.1|500|1||||8ee1898g172h8j8o8d188k8rue
5145|Galarian Zapdos|6.9|90.125.90.85.90.100|64950||100|458220|26665126|0.1|500|1||||8x2zwx8z44397n7o7pak7v7wal
5146|Galarian Moltres|15.9|90.85.90.100.125.90|64950||100|458220|26665126|0.1|500|1||||rke1giiz172hgwszgn18gxuegr
5199|Galarian Slowking|7.10|95.65.80.110.110.30|53350||100|407199|20851520|1.2|350|0|7|||zb080j8gkovbme0m8dw48k0p
5222|Galarian Corsola|13|60.55.100.65.100.30|40000|864.100|40|342580|14547712|0.2|200|0||||auh0awb0b1b2h3ayb3
5263|Galarian Zigzagoon|15.0|38.30.41.30.41.60|40000|5264.40|20|342580|14547712|0.3|200|0||||tvghs175gw33gn
5264|Galarian Linoone|15.0|78.70.61.50.61.100|49650|862.100|40|390012|19059819|1.3|350|0||||65ghi366kekc3rgogq
5554|Galarian Darumaka|5|70.90.45.15.45.50|40000|5555.100,9555.100|40|342580|14547712|0.2|200|0||||e0idqle2iiase4aoqj
5555|Galarian Darmanitan|5|105.140.55.30.55.95|53350||100|407199|20851520|1.2|350|0|5|||igidqle2iiase4aoqonsapqj
5562|Galarian Yamask|8.13|38.55.85.30.65.30|40000|867.100|40|342580|14547712|0.2|200|0||||70mk575051b8l3l555
5618|Galarian Stunfisk|8.16|109.81.99.66.84.32|46150||100|373276|17395396|0.1|500|0|8|||704ymjm15152c8b9h759he55
6058|Hisuian Growlithe|1.12|60.75.45.65.50.55|40000|6059.100|40|342580|14547712|0.2|200|0||||9za09mmg8061a19ta2
6059|Hisuian Arcanine|1.12|95.115.80.95.80.90|53350||100|407199|20851520|1.2|350|0||||a3dd0xzc9xzd62639ta89ua2
6100|Hisuian Voltorb|4.3|40.30.50.55.55.100|40000|6101.100|40|342580|14547712|0.2|200|0||||4d4e4f4gbm4i04064w
6101|Hisuian Electrode|4.3|60.50.70.80.80.150|53350||100|407199|20851520|1.2|350|0|4|||y54e4f0a4h4q4j06ah4u0g4w
6157|Hisuian Typhlosion|1.13|73.84.78.119.85.95|64950||100|458220|26665126|2.3|500|0||||0q0r5x0y0zb20u13ay191a14b3
6211|Hisuian Qwilfish|15.7|65.95.85.55.55.85|40000|904.100|40|342580|14547712|0.2|200|0||||gsgh5czekekckg2ugq
6215|Hisuian Sneasel|6.7|55.95.55.35.75.115|40000|903.100|40|342580|14547712|0.2|200|0||||7q8t7lzf7m0e7o2u7w
6503|Hisuian Samurott|2.15|90.108.80.100.65.85|64950||100|458220|26665126|2.3|500|0||||1c1d82kd1m7ggz1igo861x1qgx
6549|Hisuian Lilligant|3.6|70.105.75.50.75.105|53350||100|407199|20851520|1.2|350|0|3|||9899098z0bf1f27p6q9d7w6t
6570|Hisuian Zorua|0.13|35.60.40.85.40.70|40000|6571.100|40|342580|14547712|0.2|200|0||||jk78aw5j1o75jnay6h
6571|Hisuian Zoroark|0.13|55.100.60.125.60.110|53350||100|407199|20851520|1.2|350|0||||jk786bb01o7b68ay6f6g6hb3
6628|Hisuian Braviary|10.9|110.83.70.112.70.65|53350||100|407199|20851520|1.2|350|0||||8e888f3g8hzg8j8d188q1b8k
6705|Hisuian Sliggoo|16.14|58.75.83.83.113.40|49650|6706.100|40|390012|19059819|1.3|350|0||||eiogh6mnafitemoioj
6706|Hisuian Goodra|16.14|80.100.100.110.150.60|64950||100|458220|26665126|2.3|500|0||||lwm2irmnp1q4iueoh7j4ojep
6713|Hisuian Avalugg|5.12|95.127.184.34.36.38|53350||100|407199|20851520|1.2|350|0||||qkidqle29xase4ao9tns9uqj
6724|Hisuian Decidueye|3.6|88.112.80.95.95.60|64950||100|458220|26665126|2.3|500|0||||9899098z0bf1f27p6q9duq7w6t
7128|Paldean Tauros|6|75.110.105.30.70.100|95950||100|579100|43428609|0.1|500|0|6|||8x8t8y8z90917n927p957v7w
7194|Paldean Wooper|7.8|55.45.45.25.25.15|75000|980.100|40|499532|31918779|0.2|200|0||||5e5f57472l0e2mb92x
8017|Ogerpon Hearthflame|3.1|80.120.84.60.96.110|160300||100|787928|82487207|1.2|350|1||||98a4g3600b6197f063kv9b6ta2
8128|Paldean Tauros Blaze|6.1|75.110.105.30.70.100|95950||100|579100|43428609|0.1|500|0|6|||8x8t8y7x907t7n7p6395a27w
8351|Castform Rainy|2|70.70.70.70.70.70|650||100|28925|84404|0.1|500|0|2|||1j1d8283di7gzh1i1w1x7hbl
8386|Deoxys Attack|10|50.180.20.180.20.150|850||100|33976|118030|0.1|500|1||||8e88o0bbbg8j8b8o8daa8kezou
8413|Wormadam Sandy|11.8|60.79.105.59.85.36|3000||100|72410|570980|1.2|350|0|11|||2r28hw502p2c2q26b92v552w
8479|Heat Rotom|4.1|50.65.107.105.107.86|1750||100|52402|291083|1.2|350|0||||4d4e4f0y4h4q4j13ah4u144w
8483|Dialga Origin|16.14|100.100.120.150.120.90|3500||100|79427|692317|1.2|350|1||||onr7r8air9emq5rawweoojoows
8484|Palkia Origin|2.14|90.100.100.150.120.120|3500||100|79427|692317|1.2|350|1||||1con1e1lr9em1pgzeo1i7h1zoo
8487|Giratina Origin|13.14|150.120.100.120.100.90|3500||100|79427|692317|1.2|350|1||||nbonn8reeqemrfrgeoayh4epl8
8492|Shaymin Sky|3.9|100.103.75.120.75.127|3500||100|79427|692317|1.2|350|1||||0he10i0a172h040f1806g50gue
8555|Darmanitan Zen|1.10|105.30.105.140.105.55|8600||100|136215|2129819|1.2|350|0||||0q0r5x0y0z8i0u138d19148k
8641|Tornadus Therian|9|79.100.80.110.90.121|8600||100|136215|2129819|1.2|350|1||||35e13gq817393aucak18udueuf
8642|Thundurus Therian|4.9|79.105.70.145.80.101|8600||100|136215|2129819|1.2|350|1||||4de1ae4g172h4jg118ahbque4w
8645|Landorus Therian|8.9|89.145.90.105.80.91|8600||100|136215|2129819|1.2|350|1||||4x2z57724439c85334b9555aal
8646|White Kyurem|14.5|125.120.90.170.100.95|8600||100|136215|2129819|1.2|350|1||||uhnuuimnjccuoseneoioj5e5oo
8647|Keldeo Resolute|2.6|91.72.90.129.90.108|8600||100|136215|2129819|1.2|350|1||||7du81e1lj9p01pgzsj1i7h1zul
8648|Meloetta Pirouette|0.6|100.128.90.77.77.128|8600||100|136215|2129819|1.2|350|1||||cb3mwx8z38bvuu3r7p3bd53k7w
8681|Aegislash Blade|16.13|60.140.50.140.50.60|21200||100|234060|6578691|2.3|500|0|16|||lwv5h6ainaafagh7ayv6heb3
8718|Zygarde 10%|14.8|54.100.71.61.85.115|21200|718.40|20|234060|6578691|0.3|200|1||||ei70ekel51b8efegb9ehep5atj
8720|Hoopa Unbound|10.15|80.160.60.170.130.80|21200||100|234060|6578691|1.2|350|1||||8egh89s1ewi58j8o8dgobe8rgr
8741|Oricorio Pom-Pom|4.9|75.70.70.98.70.93|26150||100|265466|8551835|0.1|500|0|4|||4d4e4f3g4h4q4j18ah4u1b4w
8745|Lycanroc Midnight|12|85.115.75.55.75.82|30450||100|290857|10344365|1.2|350|0|12|||9v9q9m9w9xw29ody9tdt9uo9
8746|Wishiwashi School|2|45.140.130.140.135.30|26150||100|265466|8551835|1.2|350|0||||7d1k1e1lci1f1u1i1w867hbl
8774|Minior Core|12.9|60.100.60.100.60.120|26150||100|265466|8551835|1.2|350|0|12|||9k9qij3gweq69oakdkdq9u1b
8800|Necrozma Dawn Wings|10.13|97.113.109.157.127.77|35150||100|317016|12377313|1.2|350|1||||8e8889b68h8j8b8o8day8k8rh4
8888|Zacian Crowned|17.16|92.150.115.80.115.148|64950||100|458220|26665126|1.2|350|1||||hniqhpaj5kithkxnh7hlvuhmtc
8889|Zamazenta Crowned|6.16|92.120.140.80.140.128|64950||100|458220|26665126|1.2|350|1||||8xiqwx8zajit7n7o7ph77v7wtc
8898|Calyrex Ice Rider|10.5|100.165.150.85.130.50|64950||100|458220|26665126|1.2|350|1||||r1ido6e2bgasr4e3aaxtbeezap
8901|Bloodmoon Ursaluna|8.0|113.70.120.135.65.52|160300||100|787928|82487207|2.3|500|0||||mwzic9tmuwzjzkmv6fn2mz6h
8902|Basculegion Female|2.13|120.92.65.100.75.78|53350||100|407199|20851520|1.2|350|0||||1c1d82tt1m7i1p1il51x7hl8
8905|Enamorus Therian|17.9|74.115.110.135.100.46|64950||100|458220|26665126|1.2|350|1||||5g5he15i172hfv5m5n185vue5o
8964|Palafin Hero|2|100.160.97.106.87.100|120550||100|664090|57766854|2.3|500|0||||1j1d82831m1f1ubk1w861qbl
9006|Mega Charizard X|1.14|78.130.111.130.85.100|80||100|18000|3848||500|0|||Charizardite X|0q0r0x7x80yp6263eh19j464uk
9017|Ogerpon Wellspring|3.2|80.120.84.60.96.110|160300||100|787928|82487207|1.2|350|1||||981dg3830b9i97f01wkv9b6t1q
9026|Mega Raichu X|4|60.135.95.90.95.110|80||100|18000|3848||500|0|||Raichunite X|4mzl4n4ojdzmjeqs4tpb4vpa
9128|Paldean Tauros Aqua|6.2|75.110.105.30.70.100|95950||100|579100|43428609|0.1|500|0|6|||8x8t8y83907t7n7p1w951q7w
9150|Mega Mewtwo X|10.6|106.190.100.154.100.130|150||100|12000|6008||500|1|||Mewtwonite X|r17ko6r27mznzo8wzpaabe7v7w
9351|Castform Snowy|5|70.70.70.70.70.70|650||100|28925|84404|0.1|500|0|5|||igidqle2jccuanaoiocwapcx
9359|Mega Absol Z|15.13|65.154.60.75.60.151|100||100|120000|6008||500|0|||Absolite Z|gsghs1gukelqgml5gogpkil8
9386|Deoxys Defense|10|50.70.160.70.160.90|850||100|33976|118030|0.1|500|1||||8e88o0bbbg8j8b8o8daa8kezou
9413|Wormadam Trash|11.16|60.69.95.69.95.36|3000||100|72410|570980|1.2|350|0|11|||206vhwvkzq2c2q26oi2ihe2f
9445|Mega Garchomp Z|14|108.130.85.141.85.151|3000||100|72410|570980||500|0|||Garchompite Z|eiejekydvayfegeoehj4epoo
9448|Mega Lucario Z|6.16|70.100.70.164.70.151|80||100|18000|3848||350|0|||Lucarionite Z|zru8m6aizsztp0sjoim9ojul
9479|Wash Rotom|4.2|50.65.107.105.107.86|1750||100|52402|291083|1.2|350|0||||4d4e4f1l4h4q4j1iah4u7h4w
9555|Galarian Darmanitan Zen|5.1|105.160.55.30.55.135|64950||100|458220|26665126|1.2|350|0||||e0z5vpe2no61r663aonsqja2
9646|Black Kyurem|14.5|125.170.100.120.90.95|8600||100|136215|2129819|1.2|350|1||||eiidekj2iiasefegaoehepaptj
9718|Zygarde Complete|14.8|216.100.121.91.95.85|21200||100|234060|6578691|2.3|500|1||3718||ei70ekelzun1orosmvehj55atj
9741|Oricorio Pa'u|10.9|75.70.70.98.70.93|26150||100|265466|8551835|0.1|500|0|10|||8e888f3g8h8a8j8d188q1b8k
9745|Lycanroc Dusk|12|75.117.65.55.65.110|30450||100|290857|10344365|1.2|350|0|12|||9v9q9m9w9xw29ody9tdt9uo9
9800|Necrozma Dusk Mane|10.16|97.157.127.113.109.77|35150||100|317016|12377313|1.2|350|1||||r1o5zvzwzxwjr4ohzyh7beeztc
9898|Calyrex Shadow Rider|10.13|100.85.80.165.100.150|64950||100|458220|26665126|1.2|350|1||||8eb589b08gb28j8o8day8k8rh4
11351|Castform Sunny|1|70.70.70.70.70.70|650||100|28925|84404|0.1|500|0|1|||0q0r0x7x80610uqu63196414
11386|Deoxys Speed|10|50.95.90.95.90.180|850||100|33976|118030|0.1|500|1||||8e88o0bbbg8j8b8o8daa8kezou
11479|Frost Rotom|4.5|50.65.107.105.107.86|1750||100|52402|291083|1.2|350|0||||4d4e4f4gjcwz4jioah4ucx4w
11741|Oricorio Sensu|13.9|75.70.70.98.70.93|26150||100|265466|8551835|0.1|500|0|13|||wcavaw3gb1zzpq18ayb71bb3
12017|Ogerpon Cornerstone|3.12|80.120.84.60.96.110|160300||100|787928|82487207|1.2|350|1||||98n4g39w0b9x97f09tkv9b6t9u
12479|Fan Rotom|4.9|50.65.107.105.107.86|1750||100|52402|291083|1.2|350|0||||4d4e4f3g4h4q4j18ah4u1b4w`.trim().split(/\r?\n/).map(l=>{const[id,nome,tp,b,hunt,ev,teto,npc,xp,es,lo,leg,pas,megas,pedra,g]=l.split('|'),[est,elos]=es?es.split('.').map(Number):[0,0],o={id:+id,nome,t:tp.split('.').map(Number),b:b.split('.').map(Number),hunt:+hunt,ev:ev?ev.split(',').map(x=>x.split('.').map(Number)):[],teto:+teto,npc:+npc,xp:+xp,est,elos,solta:+lo/1e5,leg:leg==='1',pas:pas===''?-1:+pas,megas:megas?megas.split(',').map(Number):[],pedra,g:[]};
 for(let i=0;i<g.length;i+=2)o.g.push(parseInt(g.slice(i,i+2),36));o.total=o.b.reduce((a,c)=>a+c,0);o.chave=sem(nome);return o});
const DE=new Map(ESP.map(x=>[x.id,x])),PAI=new Map();for(const x of ESP)for(const[p]of x.ev)if(!PAI.has(p))PAI.set(p,x.id);
const MEGADE=new Map();for(const x of ESP)for(const m of x.megas)MEGADE.set(m,x.id);
const POR=new Map();for(const x of ESP)if(!POR.has(x.chave))POR.set(x.chave,x);
const acha=n=>POR.get(sem(n||''));
const STAT=['Vida','Ataque','Defesa','Ataque Especial','Defesa Especial','Velocidade'],ST=['Vida','Atq','Def','AtqE','DefE','Vel'];
const CORT=['#b9b49a','#ff8345','#4fa8ff','#64c95e','#ffd640','#84e3ea','#e06551','#bf72e0','#dcab57','#a5bbff','#ff7bab','#aac53e','#c4ad66','#8f78de','#7f6cff','#8d7891','#b2c0d4','#ffa6da'];
const LUZT=CORT.map(c=>{const n=parseInt(c.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>140?'#1b1430':'#fff'});
// quem bate em quem: [fortes, fracos, sem efeito]
const TAB=`||12 16|13
3 5 11 16|1 2 12 14
1 8 12|2 3 14
2 8 12|1 3 7 9 11 14 16
2 9|3 4 14|8
3 8 9 14|1 2 5 16
0 5 12 15 16|7 9 10 11 17|13
3 17|7 8 12 13|16
1 4 7 12 16|3 11|9
3 6 11|4 12 16
6 7|10 16|15
3 10 15|1 6 7 9 13 16 17
1 5 9 11|6 8 16
10 13|15|0
14|16|17
10 13|6 15 17
5 12 17|1 2 4 16
6 14 15|1 7 16`.replace(/^\|\|/,'|').split('\n').map(l=>l.split('|').map(x=>x.trim()?x.trim().split(' ').map(Number):[]));
const um=(a,d)=>TAB[a][0]?.includes(d)?2:TAB[a][1]?.includes(d)?.5:TAB[a][2]?.includes(d)?0:1;
const efeito=(a,ds)=>ds.reduce((p,d)=>p*um(a,d),1),naCaca=x=>x===4?5.5:x===2?2.5:x===.5?.333:x===.25?.167:x;
const tipoIdx=s=>{const b=sem(s);return TIPOS.findIndex(t=>sem(t)===b)};
const EF=[1,2,3,4,8],DIF={20:2.8669,40:3.5745,100:4.4681};
const chance=(x,i,mult=1)=>Math.min(.1,Math.max(.003,.0075*EF[i]/(DIF[x.teto]||4.4681)*1.4)*mult);
const pega=x=>!x.leg&&x.id<3000||x.id>=4000&&!x.leg&&!MEGADE.has(x.id);
const areasDe=x=>T.filter(a=>sem(a.esp)===x.chave||sem(a.nome)===x.chave);
const pedraTipo=x=>/^(Pidgey|Pidgeotto|Spearow|Hoothoot|Taillow|Swablu|Starly|Staravia|Rufflet|Fletchling|Pikipek|Trumbeak)$/.test(x.nome)?'Feather Stone':PEDRA[TIPOS[x.t[0]]];
const pedraPara=(x,d)=>x.ev.length>1?PEDRA[TIPOS[d.t[0]]]:pedraTipo(x);
const regEsp=x=>{const a=areasDe(x)[0];if(a)return a.reg;if(x.id>2000&&x.id<2100)return'Outland';if(/^Alolan /.test(x.nome))return'Alola';if(/^Galarian /.test(x.nome))return'Galar';const d=x.id<=1025?x.id:x.id%1000,f=[[151,'Kanto'],[251,'Johto'],[386,'Hoenn'],[493,'Sinnoh'],[649,'Unova'],[721,'Kalos'],[809,'Alola'],[905,'Galar'],[1025,'Paldea']];return/^(Hisuian|Paldean) /.test(x.nome)?'Paldea':f.find(y=>d<=y[0])?.[1]||'Paldea'};
const raizDe=x=>{let y=x,i=0;while(PAI.has(y.id)&&i++<5)y=DE.get(PAI.get(y.id));return y};
const familia=x=>{const r=raizDe(MEGADE.has(x.id)?DE.get(MEGADE.get(x.id)):x),l=[];(function v(y,n){l.push([y,n]);for(const[p]of y.ev)DE.has(p)&&n<4&&v(DE.get(p),n+1)})(r,0);return l};
const OUTRAS=['Fire Stone','Water Stone','Leaf Stone','Thunder Stone','Ice Stone','Punch Stone','Venom Stone','Earth Stone','Feather Stone','Enigma Stone','Cocoon Stone','Rock Stone','Darkness Stone','Ancient Stone','Metal Stone','Heart Stone','Sun Stone'];
// a nota do jogo, com a mesma conta da calculadora de lá
const EXPO=[.95,.8,.8,.8,.8,.95],BONUS=[1,1.05,1.1,1.25,2],REF=[80,80,80,80,80,80],emSeis=s=>{s=Math.min(192,Math.max(6,Math.round(s)));const m=Math.floor(s/6),r=s-m*6;return STAT.map((_,i)=>m+(i<r?1:0))};
const somaN=(b,iv,q,p,sh,leg)=>{const m=BONUS[p-1]*(sh?3:1)*(leg?4:1);return b.reduce((s,v,i)=>s+Math.round((v+2*iv[i])*q**EXPO[i]*m),0)};
const R0=Math.log(somaN(REF,emSeis(6),.8,1)),R1=Math.log(somaN(REF,emSeis(192),1.8,5,1)),escala=s=>Math.min(1,Math.max(0,(Math.log(s)-R0)/(R1-R0)));
const notaSo=(x,iv,q,p,sh)=>{const a=escala(somaN(x.b,emSeis(6),.8,1)),b=escala(somaN(x.b,emSeis(192),1.8,5,1)),s=escala(somaN(x.b,iv,q,p,sh));return b<=a?0:Math.min(10,Math.max(0,10*(s-a)/(b-a)))};
function nota(x,o){const iv=Array.isArray(o.iv)?o.iv:emSeis(o.iv),q=Math.min(1.8,Math.max(.8,o.q||1)),p=Math.min(5,Math.max(1,o.p||1));let n=notaSo(x,iv,q,p,o.sh),y=MEGADE.has(x.id)?DE.get(MEGADE.get(x.id)):DE.get(PAI.get(x.id)),k=1;while(y&&k<6){n=Math.max(n,Math.min(10,notaSo(y,iv,q,p,o.sh)+.1*k));y=DE.get(PAI.get(y.id));k++}return Math.round(n*1e3)/1e3}
const finais=x=>{const l=[];(function v(y,n){const f=y.ev.map(z=>DE.get(z[0])).filter(Boolean);for(const m of y.megas)DE.has(m)&&l.push(DE.get(m));if(!f.length||n>4)l.push(y);else f.forEach(z=>v(z,n+1))})(x,0);return l};
const notaFim=(x,o)=>{let m=null;for(const y of finais(x)){const n=nota(y,o);if(!m||n>m.n)m={n,x:y}}return m};
const npc=(x,q=1,sh)=>Math.round(Math.min(64907,x.npc)*(1+x.teto/50)*q*(sh?10:1));
const ALTAR=[[3.5,20],[3.6,24],[3.7,28],[3.8,34],[3.9,40],[4,50],[4.5,120],[5,220],[5.5,380],[6,640],[6.2,800],[6.4,1000]],pontosAltar=n=>{let p=0;for(const[a,b]of ALTAR)if(n>=a-1e-9)p=b;return p};

// ---------- desenhos próprios: um selo de pontos para cada tipo e cada livro ----------
const PONTOS=['001111100,011000110,110000011,110010011,110111011,110010011,110000011,011000110,001111100','000010000,000110000,001110010,011111010,011111110,111101111,111001111,011000110,001111100','000010000,000111000,000111000,001111100,011111110,011111110,011011110,001111100,000111000','000001111,000111111,001111101,011111011,011110111,011101110,011011110,010111100,100000000','000011110,000111100,001111000,011110000,011111110,000111100,000111000,001100000,001000000','100010001,010111010,001010100,011010110,111111111,011010110,001010100,010111010,100010001','011011000,111111110,111111111,111111111,110000011,111111111,011111110,001111100,001111100','001111100,011111110,110010011,110010011,011111110,001111100,001010100,000000000,010101010','000000000,000011000,000111100,011111110,111111111,000000000,111101111,000000000,110111011','000000111,000011111,001111111,011111110,111111100,011111000,111110000,011100000,110000000','000000000,001111100,011000110,110011011,110111011,110011011,011000110,001111100,000000000','010000010,001000100,001111100,110111011,011111110,110111011,011111110,110111011,000111000','000111000,001111110,011110111,111101111,111111111,110111111,111111110,011111110,000000000','001111100,011111110,110110110,110110110,111111111,111111111,111111111,101101101,100100100','100010001,110110011,110110110,011111110,011111110,111111111,111101111,011111110,001111100','000111100,001111000,011110000,011110000,011110000,011110001,001111011,000111110,000011100','001111100,011111110,111000111,110010011,110111011,110010011,111000111,011111110,001111100','000010000,000111000,111111111,011111110,001111100,001111100,011101110,011000110,010000010'];
const SINAL={bola:'001111100,011111110,111111111,111000111,000010000,111000111,110000011,011000110,001111100',espada:'000000011,000000111,000001110,000011100,110111000,011110000,001100000,011110000,110010000',mapa:'111011011,111011011,101011011,111011001,111011011,101011011,111010011,111011011,111011011',moeda:'001111100,011000110,110011011,110110011,110011011,110001111,110110011,011000110,001111100',taca:'111111111,101111101,101111101,110111011,011111110,000111000,000010000,000111000,011111110',pena:'000000011,000001111,000011110,000111100,001111100,001111000,011110000,011000000,110000000',lupa:'001110000,010001000,100000100,100000100,100000100,010001000,001111100,000001110,000000110',casa:'000010000,000111000,001111100,011111110,111111111,011000110,011010110,011010110,011010110',pedra:'000010000,000111000,001101100,011001110,110011111,111001110,011101100,001111000,000110000'};
const desenho=(p,cor)=>{let d='';p.split(',').forEach((l,y)=>{for(let x=0;x<l.length;x++)if(l[x]==='1'){let w=1;while(l[x+w]==='1')w++;d+=`M${x} ${y}h${w}v1h-${w}z`;x+=w}});return`<svg viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path fill="${cor}" d="${d}"/></svg>`};
const selo=(ts,cl='')=>`<span class="emb ${cl}" style="--a:${CORT[ts[0]]};--b:${CORT[ts[1]??ts[0]]}">${desenho(PONTOS[ts[0]],LUZT[ts[0]])}</span>`;
const sinal=(k,cor,cl='')=>`<span class="emb ${cl}" style="--a:${cor};--b:${cor}">${desenho(SINAL[k]||SINAL.lupa,'#1b1430')}</span>`;
const fita=t=>`<button class="fita" data-a="wiki" data-v="t:${t}" style="--a:${CORT[t]};--t:${LUZT[t]}">${TIPOS[t]}</button>`;

// ---------- os livros ----------
const VOL=[['Primeiros dias','Do cadastro ao primeiro bônus','#7ed957','bola'],['O pokemon','Tudo que faz um ser melhor que o outro','#ff8345','pena'],['Caça e combate','Dano, tipos, captura e automações','#e06551','espada'],['O mundo','Regiões, chefes, Torre, casas e ovos','#4fa8ff','mapa'],['Ouro e mercado','Comprar, vender, gemas e diamantes','#ffc84a','moeda'],['Torneios e glória','PvP, campeonatos, ginásios e placares','#bf72e0','taca'],['Segredos do Lordelas','Rotina, estratégia e erros caros','#8be0d0','casa']];
const CAPS=[];for(const l of(`@@ comeco|1|O primeiro dia|Tudo que acontece da hora em que você entra até a primeira noite caçando sozinho|começar iniciante novato tutorial inicio jogar como funciona hunt starter inicial
O PokeIdle é um jogo de **espera ativa**: o pokemon luta sozinho e o seu trabalho é decidir. Onde caçar, quem põe em campo, o que guardar, o que vender. Quem decide bem durante cinco minutos ganha o dia inteiro.
## O ciclo que se repete para sempre
1. Você escolhe uma área no **Mapa**. Cada área tem um nível, e as que passam do seu ficam com cadeado.
2. O seu pokemon corre até o selvagem mais perto e briga. Você não clica em golpe nenhum.
3. O selvagem cai e vira **corpo**. O corpo fica **30 segundos** no chão, e é nesse tempo que se joga a pokebola. Veja [[captura]].
4. O ouro entra direto na conta. As pedras e os itens raros vão para a **Mochila**.
## A sua equipe
Cabem **5 pokemon**. Só um briga por vez, e quando ele cai o próximo entra sozinho. Quem é capturado com a equipe cheia vai para o **Depot**, um depósito sem limite de espaço.
## O inicial é igual para todo mundo
Bulbasaur, Charmander e Squirtle nascem sempre com qualidade **1,6** e **27** em cada um dos seis IVs. Não adianta criar conta de novo procurando um melhor. Todo pokemon capturado depois disso é sorteado de verdade, e pode sair pior ou muito melhor.
>> As contas do QG foram feitas para o [[p:Charmander]]: ele queima as áreas de Inseto, Planta e Gelo, que são as melhores do começo.
## As duas habilidades do inicial
O inicial conta quantos selvagens **ele mesmo** derrubou, em qualquer lugar do jogo. Duas marcas dão prêmio para sempre:
| Derrotas dele | Ganha | O que muda |
| 150.000 | Ao2 | Cada golpe acerta também 1 selvagem colado no alvo. Não vale na Outland |
| 300.000 | TM | Um golpe do tipo dele, com força 1.400 na caça e 900 no PvP, que acerta 3×3 em volta do alvo. Vale em todo lugar |
É meio Z-Move de graça. Quem põe um [[zmove]] de verdade no inicial fica com o de força cheia.
## As três automações que já vêm ligadas
**Poção**, **Revive** e **Voltar à hunt** funcionam sem VIP e já começam ligadas. Com elas e um estoque de poções, a caça não para de madrugada. A lista inteira está em [[automacoes]].
## Se o time todo cair
Você acorda no Centro Pokemon. A enfermeira cura de graça, quantas vezes precisar. Cair custa **10% do XP do nível em que você está**. Veja [[desmaiar]].

@@ menu|1|Mapa dos botões|Para que serve cada botão do topo do jogo e cada bolso da mochila|botões menu janela onde fica onde clicar mochila bolso inventário
## Os botões do topo
| Botão | Abre | Aqui na wiki |
| Pokedex | As espécies, os seus shinys, o Bestiário e o Top Catch da semana | [[pokedex]] |
| Mapa | As áreas de caça | [[mapa]] |
| Market | O balcão do NPC: bolas, poções, revives e ovos | [[npc]] |
| Passe | O prêmio de cada dia que você entra | [[passe]] |
| Ranks | Os placares do servidor | [[ranking]] |
| Boss | As arenas dos chefes e o Raid da semana | [[boss]] |
| Torre | Os 100 andares, uma entrada por dia | [[torre]] |
| PvP | Ranqueado, guerra de guilds e treino | [[pvp]] |
| Ginásio | Os 18 pódios, um por tipo | [[ginasios]] |
| Torneio | Mundial, Amador e Showdown | [[campeonatos]] |
| Casa | Os postos que dividem XP | [[casa]] |
| RMT | O mercado entre jogadores e as gemas | [[mercado]] |
| Shop | A loja de diamantes | [[loja]] |
## Os bolsos da mochila
- **Itens**: pedras numa aba, itens raros na outra. Bicicletas, ovos, tickets e Z-Moves ficam nos raros.
- **Skins** e **Chocadeira**.
- **Pokemons**: o Depot de um lado e a Coleção do outro.
- **Sacrifício**: o altar comum e o shiny. Veja [[sacrificio]].
- **Prey**: as cartelas do dia. Veja [[prey]].
>> Pokebola, poção e revive não aparecem na mochila. A quantidade fica na coluna das **Automações**.
## Coleção e Depot não são a mesma coisa
O **Depot** é a pilha: o botão de vender tudo leva o que estiver lá. A **Coleção ★** é o cofre: nada sai dela sem você escolher. Pokemon bom vai para a Coleção na hora.

@@ contas|1|Contas, regras e segurança|Quantas contas pode ter, o que é proibido e o que faz uma sessão cair|conta regra banimento ban proibido termos multi 4 contas vincular sessão email 18 anos bot
## Quantas contas
Cada pessoa pode ter até **4 contas**, e no máximo 4 ligadas na mesma internet, contando todos os aparelhos da casa. Cada conta joga em **um lugar por vez**: abrir em outro aparelho pausa o primeiro, sem perder nada.
## Vincular
Junte as contas que são suas em **Configurações**, na página de vínculo. Sem isso, o saque de contas que jogam no mesmo computador pode ficar preso para análise.
## O que o jogo aceita de fora
- Consultar dados, medir e calcular: **pode**.
- Programa que joga, clica, negocia ou manda comando no lugar da pessoa: **não pode**, nem no jogo, nem no mercado.
- Usar falha do jogo para ganhar gema: **não pode**.
O QG fica do lado permitido: ele lê, calcula e avisa. Quem clica é você.
## Cadastro
- Só para maiores de **18 anos**.
- E-mail novo não aceita o sinal de + antes do @, nem ponto no Gmail.
- Conta banida mostra o motivo na entrada. Dá para pedir revisão, com resposta em até 15 dias.
!! Vender conta ou pokemon por fora do jogo dá banimento, e quem é enganado lá fora não tem a quem reclamar. Tudo que o QG ensina usa só o [[mercado]] de dentro.

@@ telas|1|Ajustes, economia e várias contas na tela|Como fazer o jogo pesar menos sem render menos|configurações desempenho lento travando economia pocket bateria som imersivo celular fps
Nenhum ajuste de tela muda o que a caça rende. Quem luta é o servidor. A tela só mostra.
## Para pesar menos
| Modo | O que some | Para quem |
| Otimizado | Os efeitos de golpe e os números de dano | Computador mais fraco |
| Economia | O cenário inteiro. Ficam os números da sessão | Celular e várias contas juntas |
| ULTRA Economia | Tudo. Sobra uma caixa de texto em fundo preto | Computador muito fraco |
No celular, **Tela sempre acesa** evita que o aparelho apague a tela e derrube a conta.
## Outros que ajudam
- **Painel de golpes**: mostra a recarga de cada golpe enquanto luta.
- **Transparência do cenário**: parede e telhado ficam transparentes na frente do seu pokemon.
- **Modo Pocket**: uma janelinha com a cena e os contadores, por cima dos outros programas.
- **Modo Imersivo**: só a batalha, em tela cheia.
## Várias contas
O jogo tem uma página oficial que mostra até 4 contas juntas. No QG cada conta abre no lugar dela, e o app consegue ler as quatro separadas. Use a daqui para os avisos funcionarem.

@@ niveis|1|Níveis e XP|As duas barras de nível, a curva que nunca para de subir e tudo que multiplica|xp experiência nível subir upar level curva treinador boost multiplicador
## Duas barras diferentes
- O nível do **treinador** abre áreas, regiões e funções.
- O nível do **pokemon** faz ele bater mais e aguentar mais. Cada nível novo cura ele inteiro.
Uma derrota paga o mesmo XP para os dois, e cada um sobe na sua barra.
## O limite de 5 níveis
Um pokemon só entra em campo se estiver no máximo **5 níveis acima** do treinador. O inicial é a exceção. Comprou um alto demais? Espere subir, ou use **Reduzir o nível** na ficha dele: volta até o nível em que a espécie nasce, e não dá para desfazer.
## A curva
Cada nível custa mais que o anterior, e não existe nível máximo. A conta é esta:
= XP total = 50 ÷ 3 × (nível³ − 6 × nível² + 17 × nível − 12)
{{curva}}
Repare: do 500 ao 1.000 custa oito vezes o que custou chegar ao 500. Por isso a área certa vale mais do que horas a mais.
## Tudo que multiplica
| Bônus | Quanto | De onde vem |
| VIP | +50% nos dois | [[loja]] |
| XP Boost | +50% no treinador | [[loja]] |
| XP Boost Pokemon | +50% no pokemon | [[loja]] |
| Sacrifício | +20% nos dois | [[sacrificio]] |
| Raid Gigantamax | até +20% nos dois, por 12 horas | [[raid]] |
| Live na Twitch | +15% nos dois, por hora trocada | [[lives]] |
| Live na Kick | +15% nos dois, por hora trocada | [[lives]] |
| Boost da guild | +10% nos dois, por 7 dias | [[guild]] |
| Posição da guild | de +1% a +10% | [[guerra]] |
| Boost dos Atrasados | ×500 até o nível 3.000, depois ×10 | [[atrasados]] |
| Evento | muda a cada um | aviso do jogo |
Eles se **multiplicam**. VIP com XP Boost dá 1,5 × 1,5 = **2,25 vezes**, e não 2. Juntar vários na mesma hora rende mais do que usar um de cada vez.
>> Junte os boosts de tempo curto nas horas em que um evento está ligado. O mesmo boost rende mais quando multiplica um número maior.

@@ lives|1|Lives: bônus de graça|Como trocar pontos de live por XP, captura e shiny, e qual troca vale mais|twitch kick live streamer pontos canal grátis bônus
Assistir à live de um streamer oficial, logado, junta pontos do canal. Os pontos viram **horas de bônus** no jogo. É o jeito mais barato de multiplicar tudo: não custa nada.
## Passo a passo
1. No jogo, clique na linha **Bônus Twitch** ou **Bônus na Kick**, no painel do treinador, e vincule. O vínculo é **para sempre**: use a sua conta principal da plataforma.
2. Assista com o vídeo rodando. Só o chat aberto não conta.
3. Abra os pontos do canal e troque. O bônus aparece em segundos.
## Quanto se junta e quanto custa
| | Kick | Twitch |
| Ganha | 10 pontos a cada 5 min (assinante, o dobro) | 10 a cada 5 min, mais 50 no baú a cada 15 min |
| +15% de XP por 1 hora | 200 pontos | 300 pontos |
| +15% de captura por 1 hora | 500 pontos | 500 pontos |
| +15% de shiny por 1 hora | 1.000 pontos | 1.000 pontos |
Existem pacotes de 3, 5 e 10 horas, sem desconto. Trocar de novo soma **tempo**, e não porcentagem.
## Junte as duas
Kick e Twitch se multiplicam: 1,15 × 1,15 = **1,32**. Com o Capture Boost da loja (×2), a captura chega a **×2,645**.
>> Conta rápida: 1 hora de live na Twitch com todos os baús dá uns 320 pontos, que pagam 1 hora de +15% de XP. Ou seja, quem assiste enquanto caça mantém o bônus ligado quase o tempo todo.

@@ atrasados|1|Boost dos Atrasados|O atalho de quem começou tarde, quanto custa e quando vale|alcançar x500 comprar nivel rapido diamante atalho
Um pacote da loja que multiplica o XP por **500** até o nível 3.000, e por **10** daí até você alcançar o **1.000º** treinador do ranking. Chegou lá, ele acaba sozinho.
## O preço acompanha o que falta
= preço = 1.000 diamantes × XP que falta ÷ XP total do alvo (mínimo 50)
A conta é em XP, e não em níveis. Com o alvo no 1.600, quem está no 800 andou metade dos níveis e só **12%** do XP, então ainda paga 876. Esperar subir um pouco antes de comprar quase não economiza.
| Seu nível | Caminho em XP | Preço com alvo no 1.600 |
| 1 | 0% | 1.000 |
| 400 | 1,5% | 985 |
| 800 | 12% | 876 |
| 1.200 | 42% | 579 |
| 1.440 | 73% | 272 |
## Enquanto está ligado
- Não tem prazo. Só termina no alvo.
- Desmaiar **não tira XP**. É a hora de arriscar áreas fortes.
- Multiplica com VIP, boosts, guild e lives.
- O alvo é recalculado todo dia, mas o seu fica travado no dia da compra.
## Quando vale
O pacote não custa menos no futuro. Se você vai usar, o começo é a melhor hora: cada nível a mais abre áreas que rendem mais ouro e mais gemas por hora.

@@ stats|2|Os números de um pokemon|IV, qualidade, potência e refino: o que é sorteado, o que muda e o que não muda nunca|iv qualidade stats atributos hp ataque defesa velocidade speed refino sorteio nascer bom forte
Dois pokemon da mesma espécie e do mesmo nível quase nunca são iguais. Três sorteios acontecem **na hora da captura** e não mudam nunca mais.
## Os três sorteios
| Sorteio | O que é | Peso |
| IV | Seis números de 1 a 32, um por atributo (máximo 192) | Médio |
| Qualidade | De 0,8 a 1,8, mexe nos seis atributos | Alto |
| Potência | De P1 a P5 | Altíssimo no P5 |
Os três são independentes. Um pokemon com IV perfeito pode ter qualidade fraca. Evoluir **não** sorteia nada de novo.
## Como sai cada atributo
= atributo = (base + 2 × IV) × nível ÷ 100 × qualidade^expoente × potência × shiny × lendário
O expoente é 0,95 para vida e velocidade e 0,8 para os outros.
## As chances da qualidade
{{qualidade}}
Ninguém nasce entre 1,6 e 1,7. É de propósito. O único 1,6 do jogo é o inicial.
## Vida na luta
= vida na luta = vida do atributo × 12 (mínimo 24)
O selvagem ainda ganha 5 vezes isso. Veja [[combate]].
## Velocidade não é corrida
A velocidade **não** aumenta o dano nem faz o pokemon correr mais. Ela encurta a **recarga**:
- Nos golpes, até 7%, somando a velocidade da espécie com o IV dela.
- No ataque básico, 0,01 segundo por ponto de IV. Com 32, o golpe de 2 segundos sai em 1,68.
## Refino: melhorar depois de nascer
É o único jeito de mexer na base. Você paga com a **pedra do tipo** do pokemon, a mesma da evolução. Quem tem dois tipos usa as duas pedras somadas.
= chegar a +N num atributo custa 500 × N³ pedras
| Grau | Custo do degrau | Total |
| +1 | 500 | 500 |
| +2 | 3.500 | 4.000 |
| +3 | 9.500 | 13.500 |
| +5 | 30.500 | 62.500 |
| +10 | 135.500 | 500.000 |
O preço é contado **por atributo**. Quatro atributos no +1 custam 2.000 pedras, e um só no +4 custa 32.000. Espalhar é muito mais barato. O refino entra antes dos multiplicadores, então cada ponto vale 6 vezes mais num P5 shiny e 24 vezes num lendário P5 shiny. Velocidade não refina.
>> Não refine pokemon que você vai trocar logo. As mesmas pedras vendem no [[mercado]].

@@ nota|2|Nota, Poder e Calculadora|O número de 0 a 10 que decide se um pokemon vale dinheiro|nota n= poder calculadora comparar avaliar faixa bom 3,5
## Nota: o quanto ele nasceu bem
A nota vai de **0** a **10** e compara o pokemon só com a própria espécie. Zero é o pior nascimento possível e dez é um P5 shiny com IV perfeito. Subir de nível **não muda** a nota.
| Nota | Faixa | O que fazer |
| até 3 | fraco a mediano | NPC |
| 3 a 4 | razoável | a partir de 3,5 já pode vender a jogadores ou sacrificar |
| 4 a 5 | bom | mercado |
| 5 a 6 | forte | mercado ou equipe |
| 6 a 8 | poderoso a mítico | guardar ou vender caro |
| 8 a 10 | lendário a divino | raridade |
O número **3,5** é o mais importante do jogo: é o piso do [[mercado]] e do [[sacrificio]]. O QG tem a conta pronta em **Dinheiro, Vender**.
## O que sobe a nota
- **Evoluir** sobe sempre, no mínimo 0,1 por evolução. Um 3,4 que evolui pode passar do piso e virar vendável.
- **Refinar** também sobe.
- Shiny e potência já entram na conta.
## Poder ⚔: o número do ranking
= poder = nível × 10 × força de nascimento
Serve só para ordenar o ranking. Não entra na luta.
## Lendário não tem nota
Ele é 4 vezes mais forte em tudo e passa da régua. No lugar do número aparece **INESTIMÁVEL**.
## A calculadora do jogo
Fica no desenho de calculadora, na coluna do seu retrato. Na primeira aba você põe espécie, IVs, qualidade e potência e vê a nota, o peso de cada atributo e a nota que ele teria **depois de evoluir**. Na segunda, dois pokemon lutam várias vezes e ela diz quem ganha mais.
>> Antes de vender barato um pokemon entre 3,2 e 3,4, veja na calculadora a nota da forma final. É aí que se acha dinheiro esquecido no Depot.

@@ potencia|2|Potência: de P1 a P5|O sorteio mais raro da captura e por que um P5 nível 20 vale mais que um P1 nível 80|potencia p1 p2 p3 p4 p5 raro multiplicador tier
Um número de 1 a 5, sorteado uma vez na captura. Nível qualquer um sobe. Potência, não.
{{potencia}}
## Multiplica com o resto
Shiny é ×3 e lendário é ×4. Os três se multiplicam: P5 shiny dá **×6**, P5 lendário dá **×8** e P5 lendário shiny dá **×24**.
## Outros jeitos de ter potência alta
Os ovos do Market nascem com a potência garantida: P2, P3 ou P4. Não existe ovo P5. Veja [[ovos]].
## O NPC não enxerga
A venda ao NPC ignora a potência. Um P4 vendido no balcão é dinheiro jogado fora. P5, mesmo fraco, pode ir ao [[mercado]] com qualquer nível e qualquer nota.

@@ shiny|2|Shiny|Como nasce, quanto demora, quanto vale e por que a melhor bola ajuda duas vezes|shiny brilhante raro chance 24000 fragmento stone boost caçar
O shiny tem outra arte, é **3 vezes** mais forte nos seis atributos e vale 10 vezes mais no NPC. No [[mercado]] ele só é vendido por **gemas**.
## A chance
**1 em 24.000**, igual para todas as espécies que têm forma shiny. Com o Shiny Boost da loja, 1 em 12.000. Os bônus de live somam mais 15% cada um, multiplicando.
## Ele só aparece na bola
Na caça todo selvagem parece comum. O brilho é sorteado no **arremesso**, antes de saber se a bola vai fechar. Duas coisas saem disso:
- Quem não joga bola nunca vê shiny.
- Um shiny pode escapar. A bola melhor fecha mais vezes, então salva mais shinys.
Na **Outland não existe shiny**.
## O que vem garantido
A soma dos IVs é sorteada de novo até passar de **110**. Qualidade e potência saem normalmente.
## Evoluir um shiny
Precisa da **Shiny Stone** do tipo principal. Ela é feita com **10 fragmentos** no Professor Carvalho, e o fragmento cai só na [[outland]]: 1 em 250.000 na primeira. Se a próxima forma ainda não tem arte shiny, o jogo recusa a evolução e não gasta a pedra.
| | Dá para vender? |
| Fragmento de Shiny Stone | Sim |
| Shiny Stone pronta | Não, fica com quem fez |
## Três caminhos para ter um
1. **Bola**: qualquer área com espécie shiny. Depende de sorte.
2. **Ovo Shiny**: garantido, com 10 fragmentos. Veja [[ovoshiny]].
3. **Mercado**: comprar com gemas.
>> Vai usar Shiny Boost? Ligue junto com muita bola e numa área de muitas derrotas por hora. O que conta é o número de arremessos.

@@ lendarios|2|Lendários e Míticos|Os mais fortes do jogo, de onde saem e o piso com que nascem|lendario mitico ultra beast mewtwo articuno x4 inestimável
Valem **4 vezes** em todos os atributos, o maior multiplicador que existe. Vale para todos, de Kanto a Paldea, e para as Ultra Beasts.
## Como conseguir
- **Arena Mística**: entra com um [[mistico|Mystic Ticket]], que cai dos chefes. O lendário é sorteado e você tem **uma** bola.
- **Mercado**: lendário tem passe livre, vende com qualquer nível.
Nenhuma área de caça tem lendário, e nenhum ovo choca lendário. Os chefes têm a cara deles, mas não se capturam.
## O piso de nascimento
Nível 100, qualidade 1,00 ou mais e IVs somando 111 ou mais. A potência gira como em qualquer captura.
## Onde são proibidos
No **Showdown** e no **Campeonato Amador**. No Mundial entram.
!! Ponha o lendário na Coleção assim que ele chegar. Como ele não tem nota, a regra de nota da Auto Coleção não o protege, e no Depot ele entra no vender tudo.

@@ pokedex|2|A Pokedex e o Top Catch|Os registros, os filtros que ninguém usa e o prêmio da semana por capturar espécies diferentes|pokedex registro top catch capturar tudo completar coleção semana espécies
## Os três estados
- **???**: você nunca encontrou.
- **Nome sem cor**: já viu ou derrotou.
- **Cartão colorido**: já capturou pelo menos uma vez. Fica para sempre, mesmo que você venda o pokemon.
## Filtros que valem ouro
- No **Mapa**, filtro **Pokedex**, opção **Não capturados**: só as áreas com espécie que falta.
- Ainda no Mapa, **Top Catch: não capturados na semana**: o mapa se refaz a cada captura.
- Na Pokedex, **Ordenar por** mostra quem tem mais ataque, vida ou velocidade dentro de um tipo.
## Números estranhos
| Faixa | O que é |
| #1 a #1025 | As espécies de sempre |
| #2001 a #2058 | As variantes da Outland |
| #3000 em diante | As Megas |
| #4000 em diante | As formas regionais (4019 é o Rattata de Alola) |
## Top Catch: a corrida da semana
Conta quantas **espécies diferentes** você capturou **com bola** de domingo a sábado, 23h59. Repetir espécie não soma.
| Posição | Prêmio |
| 1º | 50 diamantes e selo no chat |
| 2º ao 10º | 20 diamantes |
| 11º ao 100º | 5 diamantes |
Além da posição, cada marca de espécies na semana dá boosts: {{topcatch}}
>> A captura da Torre também conta. E quem quer volume pula de área assim que captura: cada espécie nova vale o mesmo ponto, então as de chance maior primeiro. O QG monta essa fila em **Decisões, Capturar**.

@@ evolucao|2|Evoluir|Nível, pedra, as exceções e o atalho para completar famílias|evoluir evolução eevee nível pedra bebê forma final família cadeia
Evoluir pede **duas coisas juntas**: o nível certo e **1 pedra** do tipo. Faltando uma, o botão recusa e não gasta nada.
## O nível
Em Kanto e Johto cada espécie tem o seu. De Hoenn em diante a regra é uma só:
| Virar | Nível |
| O do meio de uma família de três | 40 |
| O primeiro degrau de uma família de dois | 40 |
| A última forma | 100 |
## A pedra
É a do **tipo principal**, o primeiro que aparece. As exceções:
- Família com mais de um destino pede a pedra do que ele **vai virar**.
- Pidgey, Spearow, Hoothoot, Taillow, Swablu, Starly, Rufflet, Fletchling e Pikipek pedem **Feather Stone**, e não Sun Stone.
- Shiny pede a **Shiny Stone** do tipo. Veja [[shiny]].
A tabela completa está em [[pedras]].
## Eevee
Evolui no **nível 80** para qualquer um dos oito: Water Stone dá Vaporeon, Thunder Stone dá Jolteon, Fire Stone dá Flareon, Enigma Stone dá Espeon, Darkness Stone dá Umbreon, Leaf Stone dá Leafeon, Ice Stone dá Glaceon e Heart Stone dá Sylveon.
## Bebês
São 14, como Pichu e Mime Jr.. Moram em regiões altas, mas nascem no nível 20 ou 40 quando capturados, e sobem até evoluir.
## Quem não evolui
As variantes da **Outland**. Ancient Pupitar nunca vira Tyranitar.
## Evoluir para preencher a Pokedex
O primeiro da família é o **mais fácil de capturar**, e evoluir registra os próximos. Um Bulbasaur capturado (2,93% com a melhor bola) vira Ivysaur e Venusaur com duas pedras, em vez de tentar o Venusaur a 1,88%. Só lembre: para o **Top Catch** conta a captura com bola, e evolução não soma.

@@ pedras|2|As pedras|Que pedra cada tipo usa, de quem cai e para que mais serve|pedra stone fire water leaf thunder drop cair farmar vender sun heart metal
{{pedras}}
## De onde caem
O selvagem solta a pedra de **cada tipo** dele. Um de dois tipos tem duas chances separadas.
| Quem caiu | Chance de cada pedra |
| Primeira forma (Charmander) | 0,2%, 1 em 500 |
| Forma do meio (Charmeleon) | 0,35%, 1 em 286 |
| Última forma ou quem não evolui (Charizard, Tauros) | 0,5%, 1 em 200 |
| Hoenn, quem ainda evolui | 0,2% |
| Hoenn, quem não evolui mais | 0,5% |
Fantasma e Sombrio usam a mesma Darkness Stone, e quem tem os dois tipos solta uma só.
## Para que serve
Evoluir, refinar ([[stats]]) e **vender**. Pedra que cai na caça é negociável. Pedra **comprada** no mercado fica presa à conta e não pode ser revendida.
>> Para juntar pedras, prefira espécies de dois tipos que não evoluem, numa área fácil com muitas derrotas por hora. A página de cada pokemon diz a chance dele.

@@ sacrificio|2|Sacrifício|O que fazer com pokemon bom demais para o NPC e comum demais para vender|sacrificio altar pontos osso boost xp 20% descartar depot
O altar troca pokemon de nota **3,5 ou mais** por XP. Fica em **Mochila, Sacrifício**. Quem vai para lá some para sempre.
## Quanto vale cada nota
| Nota | Pontos | Nota | Pontos |
| 3,5 | 20 | 4,5 | 120 |
| 3,6 | 24 | 5,0 | 220 |
| 3,7 | 28 | 5,5 | 380 |
| 3,8 | 34 | 6,0 | 640 |
| 3,9 | 40 | 6,2 | 800 |
| 4,0 | 50 | 6,4 ou mais | 1.000 |
## Quanto tempo de bônus
O prêmio é **+20% de XP** no treinador e no pokemon.
| Pontos | Tempo | Horas por 100 pontos |
| 50 | 8 h | 16 |
| 125 | 1 dia | 19,2 |
| 250 | 2 dias e 12 h | 24 |
| 500 | 6 dias | 28,8 |
| 1.000 | 14 dias | 33,6 |
**Espere encher.** Com 1.000 pontos, resgatar de 50 em 50 dá 6 dias e meio. Resgatar uma vez só dá 14. Cabem até 30 dias guardados.
## O Osso do Sacrifício
Cai na [[outland]], 1 em 250.000. Cada um põe 10 pontos na barra, e também vende no mercado.
## O altar shiny
1 shiny vira **1 Fragmento de Ovo Shiny**, seja qual for a nota ou o nível. Com 10 fragmentos sai um [[ovoshiny]]. Dez shinys por um só faz sentido quando os dez valem menos que o fragmento no mercado: confira o preço antes.
## Quem não pode ir
Equipe, lendários, o inicial, quem está em posto de casa ou com Exp. Share, quem está à venda e as equipes de PvP.
>> Sacrificar ou vender? Entre 3,5 e 4,0 quase ninguém compra, e o altar é o destino natural. Acima de 4,5 tente o mercado primeiro. A página **Dinheiro, Vender** faz essa conta para você.

@@ combate|3|Como a luta funciona|A conta do dano, a escolha do golpe, a recarga e a vantagem do selvagem|dano luta golpe recarga cooldown stab ataque básico investida batalha formula
## A conta do dano
= dano = ((2 × nível ÷ 5 + 2) × força × ataque ÷ defesa) ÷ 50 + 2
Depois multiplica por três coisas:
- **×1,5** se o golpe é do tipo do próprio pokemon.
- A **vantagem de tipo**, que na caça é mais forte que o normal. Veja [[tipos]].
- Um sorteio entre 0,85 e 1.
Golpe físico usa Ataque contra Defesa. Golpe especial usa Ataque Especial contra Defesa Especial.
## Quem escolhe o golpe
O próprio pokemon. A cada ataque ele olha os golpes prontos e usa o que causa **mais dano naquele alvo**.
## Recarga
Quanto mais forte o golpe, mais ele demora, mas a conta favorece os fortes:
| Força | Recarga | Força por segundo |
| 15 | 10 s | 1,5 |
| 40 | 15,9 s | 2,5 |
| 100 | 30 s | 3,3 |
| 150 | 33 s | 4,5 |
| 300 | 42 s | 7,1 |
| 600 | 60 s | 10 |
Toda última forma tem **dois** golpes de 600. Lendário tem três. É por isso que evoluir muda tanto.
## O ataque básico
Enquanto os golpes recarregam, sai uma **Investida** de força 30 a cada 2 segundos, no tipo dele. Ela é **física**: um Alakazam, com 50 de Ataque, quase não arranha entre um golpe e outro.
## Trocar não zera a recarga
A recarga só corre com o pokemon em campo. Tirou, pausou. Voltou, continua. Entre duas trocas passam 3 segundos.
## O selvagem joga com vantagem
| | Você | Selvagem |
| Vida | ×1 | ×5 |
| Dano | ×1 | ×1,8 |
| Tempo mínimo entre golpes | 0,9 s | 1,4 s |
Por isso área do seu nível com tipo errado mata, e área um pouco abaixo com tipo certo rende o dobro.
## Ouro de cada derrota
Cresce com o nível do selvagem até o 25.000 e depois para. O bônus de loot soma 15%, e o **Loot Boost** aumenta esse pedaço.
| Nível | Ouro | Com Loot Boost |
| 1 | 41 | 43 |
| 100 | 658 | 692 |
| 1.000 | 2.624 | 2.761 |
| 5.000 | 6.900 | 7.260 |
| 25.000 | 18.142 | 19.088 |

@@ tipos|3|Tipos: a tabela inteira|Quem bate em quem, quanto dói na caça e como montar o time|tipo vantagem fraqueza forte fraco contra efetivo imune tabela resistência
Na caça a vantagem de tipo é **mais forte** que no Pokemon comum, para os dois lados.
| Situação | Comum | Na caça |
| Dobro nos dois tipos | ×4 | ×5,5 |
| Forte | ×2 | ×2,5 |
| Neutro | ×1 | ×1 |
| Fraco | ×0,5 | ×0,33 |
| Fraco nos dois | ×0,25 | ×0,17 |
| Imune | ×0 | ×0 |
Entre um golpe forte e um fraco a diferença é de quase **8 vezes**. Nenhum boost da loja chega perto disso.
## Toque num tipo
{{tipos}}
## Como ler na prática
1. Veja o tipo do selvagem da área.
2. Procure quem bate forte **nele**.
3. Confira se o golpe **dele** não é forte contra você.
4. Os dois valem? É área para dormir tranquilo.
Cada tipo tem uma página só dele aqui na wiki, com as melhores espécies e as áreas.

@@ sazonal|3|O dia de cada tipo|A virada das 18h que dobra metade do jogo|dia sazonal tipo do dia 18h virada novato shield escudo alerta vermelho
Todo dia às **18h** de Brasília um dos 18 tipos é sorteado. Até o dia seguinte, quem tem esse tipo fica com **o dobro** de ataque, defesa e vida, mas só nas áreas do Mapa. Não repete nenhum dos 3 dias anteriores.
## O que muda no dano
| Quem bate | Quem apanha | Dano |
| Do tipo do dia | Outro tipo | ×2 |
| Outro tipo | Do tipo do dia | ×¼ |
| Do tipo do dia | Do tipo do dia | ×½ |
| Outro | Outro | ×1 |
## Shield do Novato
Quem está abaixo do nível do meio do servidor tem um escudinho dourado: os selvagens do dia **não** ficam mais fortes contra você, e os seus pokemon do dia continuam dobrados. Só vantagem.
## O alerta vermelho
Sem o escudo, se o ícone do dia piscar em vermelho, os selvagens daquela área estão dobrados contra você. Troque de área até as 18h do dia seguinte.
## Onde não vale
PvP, guerra, torneios, chefes, Raid, Safari, Arena Mística, Torre e ginásios.
>> Dia do **seu** tipo é o dia de tentar a área mais forte que você já abriu. Em **Decisões, Onde caçar**, conte qual é o tipo de hoje e os planos mudam sozinhos.

@@ captura|3|Captura|A chance de verdade de cada bola, quanto custa um pokemon e o que aumenta|capturar pokebola bola chance ultra beast great poke ball pegar arremesso corpo
Só se captura **corpo no chão**. Cada corpo aceita **uma** bola: errou, ele some.
## A chance de cada bola
{{bolas}}
O que decide é o **lugar na família**, e não a região nem a raridade. Um Pichu e um Turtwig têm a mesma chance de um Bulbasaur.
= chance = 0,0075 × (bola ÷ dificuldade) × 1,4, entre 0,30% e 10%
A dificuldade é 2,87 para o primeiro de uma família de três, 3,57 para o do meio ou o primeiro de uma família de dois, e 4,47 para o último ou quem não evolui.
## Qual bola compensa
O ouro gasto **por captura** é menor com a bola barata. O **tempo** é muito menor com a bola boa, porque cada corpo só aceita uma.
{{custobola}}
- **Quer a espécie e está sem ouro:** Poke Ball e paciência.
- **Quer shiny, Top Catch ou pokemon para vender:** a melhor que o bolso aguenta. O gargalo é o número de corpos.
- **Beast Ball:** só por diamantes. Guarde para shiny na tela e para a Arena Mística.
## Com quem ele nasce
O selvagem luta no nível da área, mas o capturado entra no máximo no nível da espécie: **20**, **40** ou **100**, conforme o lugar na família. Até o nível 100 ele vem no nível em que caiu.
## O que aumenta a chance
| Bônus | Multiplica por |
| Capture Boost da loja | 2 |
| Live na Kick ou na Twitch | 1,15 cada uma |
| Prey de captura, 1 a 5 estrelas | 1,03 a 1,15, só na espécie da cartela |
| Safari | 1,15 |
| Torre Eterna | 1,05 |
Todos multiplicam entre si, até o teto de 10%.
## Jogar bola sozinho
A automação **Pokebola** é VIP. Ela joga uma bola por corpo, a cada 1,2 segundo. **Até capturar** para na primeira. **Sem parar** segue para sempre, e é a certa para shiny. Sem VIP, você tem 30 segundos por corpo para clicar.
>> Em **Decisões, Capturar** o QG calcula quem vale a pena pegar agora, quantas derrotas vai levar e quanto ouro gasta.

@@ prey|3|Prey: a cartela do dia|O bônus grátis das 18h, quando pagar por outra roleta e quando parar|prey cartela roleta estrela dano defensivo spawn bônus diario espécie
Uma cartela por dia, **de graça**, que dá um bônus contra **uma** espécie. Fica em **Mochila, Prey**. A segunda cartela custa 100 diamantes, uma vez só.
## Como usar
1. Depois das 18h, use a roleta grátis. Ela mostra 9 espécies, o bônus e as estrelas.
2. Escolha uma das 9. De preferência a que mora na melhor área para você.
3. Vá caçar na área dela. Fora de lá a cartela não faz nada.
## Os bônus
| Estrelas | Chance | Dano | Dano recebido | Captura | Selvagens por onda |
| 1 | 55% | +10% | −10% | +3% | +1 |
| 2 | 30% | +20% | −20% | +6% | +2 |
| 3 | 10% | +30% | −30% | +9% | +3 |
| 4 | 4,5% | +40% | −40% | +12% | +4 |
| 5 | 0,5% | +50% | −50% | +15% | +5 |
**Spawn** costuma ser o melhor para quem já mata rápido: mais selvagens é mais XP, ouro, pedra e bola de uma vez. **Dano** é o melhor para quem demora em cada luta. **Defensivo** serve para dormir numa área arriscada.
## Roletar de novo
Cada quadrado custa 1 milhão na primeira vez e **dobra** a cada vez. Cinco vezes já são 31 milhões. O 5 estrelas sai 1 vez em 200, então não corra atrás dele.
## Regiões
No topo da cartela dá para escolher pelo menos 2 regiões. Marque só as que você já abriu: as 9 espécies vêm delas.
!! Às 18h tudo volta ao começo. Não pague roleta às 17h.

@@ bestiario|3|Bestiário|O único bônus de dano que fica para sempre|bestiario derrotas 100000 dano permanente abates
Derrotar muitas vezes a mesma espécie dá **dano para sempre** contra o tipo dela.
| Derrotas da espécie | Dano contra o tipo |
| 25.000 | +0,05% |
| 50.000 | +0,15% |
| 100.000 | +0,50% |
## Como soma
- De cada espécie vale só a maior marca.
- Espécies do mesmo tipo **somam**.
- Espécie de dois tipos conta nos dois.
- Contra um alvo de dois tipos, os dois bônus entram.
## Vale a pena?
Parece pouco, e no começo é. Ele compensa para quem já vai ficar semanas na mesma área: parar em **99.000** é jogar fora, e ir até 100.000 rende dez vezes o bônus dos 25.000. As derrotas antigas contam, até as de antes do Bestiário existir.
Só vale no Mapa, Outland incluída. Fica de fora tudo que é arena.

@@ desmaiar|3|Desmaiar, curar e sair vivo|Quanto custa cair, o que cada item cura e a trava dos 3 segundos|desmaiar morrer cair poção revive curar centro joy escape rope perder xp
## Quando um cai
Com a automação **Revive** ligada, ele levanta na hora: com 10% da vida no Revive comum, inteiro no Max Revive. Sem revive, entra o próximo da equipe.
## Quando todos caem
Você vai para o Centro e perde **10% do XP do nível atual**. No nível 50 isso são 11 mil de XP. No 1.000, quase 5 milhões. Com o Boost dos Atrasados ligado não se perde nada.
## Os itens do balcão
| Item | Ouro | Para que |
| Small Potion | 50 | Começo |
| Great Potion | 150 | |
| Ultra Potion | 400 | |
| Hyper Potion | 800 | |
| Ultimate Potion | 1.500 | A mais forte do balcão |
| Revive | 600 | Levanta com 10% da vida |
| Max Revive | 2.500 | Levanta inteiro |
As poções curam um valor **fixo**. A **Golden Potion** cura por porcentagem, e por isso é a que serve para nível muito alto.
## Internet caiu?
Você tem **90 segundos** para voltar e continua de onde estava. Passou disso, a equipe fica guardada de pé, sem perder XP. Só nas arenas pagas (chefe e Arena Mística) a luta se perde.
## Sair da luta
O botão do Centro trava por 3 segundos depois de cada dano. A **Escape Rope**, de 1 diamante, sai na hora.

@@ automacoes|3|Automações do jogo|As 19 que existem, quais são grátis e como regular cada uma|automação vip automático poção revive voltar hunt auto venda coleção repor radar rmt melhor hunt farm noite
São as únicas que podem jogar por você. Luz **roxa** é trabalhando, **laranja** é ligada mas parada por falta de algo, apagada é desligada.
## As grátis
| Automação | Como regular |
| Poção | De 10% a 100% da vida. Use 30% em área fácil e 50% ou mais em área forte |
| Revive | Marque o mais barato primeiro. A ordem dos cliques é a ordem de uso |
| Voltar à hunt | Deixe ligada. Ela só para se acabar poção **e** revive |
| Auto Coleção | Ligue Lendário, Shiny e Potência P4+, e ponha a regra de nota em 3,5 |
## As do VIP
| Automação | Serve para |
| Pokebola | Jogar bola em todo corpo |
| Melhor hunt | Ir para a área que rende mais e trocar sozinha |
| Repor itens | Comprar bola, poção e revive, com piso e teto de gasto |
| Auto Venda | Vender ao NPC na captura quem não passou na Auto Coleção |
| Prey | Roletar até sair o que você quer, com limite de ouro |
| Torre Eterna | Jogar a Torre inteira |
| Repetir boss | Emendar chefes até acabar o token |
| Fila PvP e Rodízio PvP | Partidas em sequência, trocando a formação |
| EXP Share e XP da Casa | Passar o posto para o próximo da fila |
| Chocadeira | Pôr outro ovo quando abre vaga |
| Radar do RMT | Avisar, ou comprar, o que você procura |
| Vender no RMT | Anunciar até 10 itens pelo seu preço, guardando o que você mandar |
| Resgate do Passe | Pegar o prêmio do dia à meia-noite |
## As travas que evitam prejuízo
- **Voltar à hunt** para depois de 3 quedas sem derrotar ninguém. A área é forte demais.
- **Repor itens** nunca passa do piso de ouro que você marcou.
- **Melhor hunt** deixa de fora por 1 hora a área em que o time caiu.
- **Auto Venda** nunca vende especial. Mesmo assim, ligue a Auto Coleção **antes** dela.
>> A dupla mais rentável do VIP é **Vender no RMT** com **Auto Coleção**: as pedras e os fragmentos vão para o mercado sozinhos enquanto você dorme. O preço certo para pôr nela está em **Dinheiro, Vender**.

@@ mapa|4|O Mapa e a sessão|Regiões, níveis, a espera entre áreas e como comparar duas caças|mapa região regiões área hunt analyser sessão trocar lucro kanto johto hoenn
## As regiões
| Região | Nível do treinador |
| Kanto | 1 |
| Outland | 150 |
| Johto | 200 |
| Hoenn | 500 |
| Sinnoh | 1.000 |
| Unova | 5.000 |
| Kalos | 10.000 |
| Alola | 25.000 |
| Galar | 40.000 |
| Paldea | 75.000 |
Cada região tem a página dela aqui, com todas as áreas.
## Trocar de área
Duas esperas, as duas de **10 segundos**: entre uma entrada e outra, e depois de trocar dano. Sair e voltar para ganhar onda cheia não compensa: a onda nova chega em menos de 3 segundos.
## Comparar duas áreas
Passe o mouse num marcador aberto e leia XP por hora, ouro por hora e contra quem você é forte. O QG faz isso para **todas** de uma vez, com os seus números medidos.
## A Sessão
A prancheta conta tudo desde o último **Reset**: XP, ouro, derrotas, capturas, drops e **custos**. O número que importa é o **Lucro líquido por hora**, com bola e poção já descontadas. Zere ao trocar de área, senão os números misturam.
## Ondas
Toda área foi feita com o mesmo ritmo: o mesmo time limpa uma onda no mesmo tempo em qualquer lugar. O que muda é quanto cada selvagem aguenta e quanto paga. Áreas do nível certo com tipo certo ganham sempre.

@@ outland|4|Outland|As 40 portas, as cinco raridades que viram dinheiro e a hora de subir|outland boss token fragmento chave bicicleta shiny stone osso ficha gema farmar dinheiro 150
Abre no nível **150** e é o único lugar onde caem as cinco raridades. Para quem quer transformar tempo em gemas, é aqui.
## O que cai
| Item | Chance na primeira | Serve para |
| [[i:Boss Token]] | 1 em 10.000 | Entrar nos [[boss|chefes]], no [[raid]] e na [[torre]] |
| Fragmento de Chave | 1 em 250.000 | 10 fazem uma [[casa]] |
| Fragmento de Shiny Stone | 1 em 250.000 | 10 fazem a pedra que evolui [[shiny]] |
| Fragmento de Bicicleta | 1 em 250.000 | 10 fazem uma [[bicicleta]] |
| Osso do Sacrifício | 1 em 250.000 | 10 pontos no [[sacrificio]] |
Os cinco vendem no mercado. Cada derrota sorteia os cinco separados.
## As 40 portas
É sempre o mesmo mapa, com os mesmos pokemon no nível 150. O que sobe é só a chance. Entre **sempre na mais alta que o seu nível abre**: não fica mais difícil.
{{outlands}}
## O que não muda
XP, ouro, pedras e captura são iguais nas 40. Por isso, acima do nível 200, a Outland rende pouco XP. Ela é para juntar gema, não para subir.
Loot Boost, guild, Raid e eventos **somam** num bônus só e multiplicam as cinco chances.
## O limite do servidor
Cada raridade tem um máximo por dia para o servidor inteiro: 200 mil tokens e 5 mil de cada fragmento. Acabou, só volta à meia-noite.
>> Aqui não sai shiny. Não gaste bola em toda derrota.

@@ guild|4|Guilds|Entrar, ajudar e receber: o que uma guild dá de verdade|guild clã entrar criar membro dono tag banco boost quadro
## O que você ganha por estar numa
- **+10% de XP por 7 dias** quando o banco junta 500 diamantes. Vale para todos, até para quem não doou.
- **Bônus da guerra**: de +1% a +10% de XP e loot para quem está no time. Veja [[guerra]].
- **Boss Raid**: até +5% para a guild inteira.
- Diamantes no fim do mês, para o time das 8 primeiras.
## Como escolher
Abra o botão da guild e vá no **Quadro**. Use **só as que posso entrar** e ordene por **GP**. Uma guild entre as 10 primeiras com vaga no time vale mais que uma famosa onde você fica de reserva.
| Porta | Como entra |
| Aberta | Na hora |
| Com requisitos | Na hora, se tiver nível e PR |
| Fechada | Pedindo |
## Cuidados
- Quem sai espera 5 minutos para entrar em outra e **24 horas** para lutar por ela.
- Doação não volta, nem para quem é expulso.
- Criar custa 250.000 de ouro. Trocar o nome, 50 diamantes.
- Uma guild só com as suas contas não dá bônus: com até **15 pessoas** não existe reserva para o Boss Raid, e abaixo da 64ª em força ela não entra na guerra.
## Sub-dono
Faz quase tudo que o dono faz: convida, expulsa, escala o time, cuida da guerra e do chat. Só não apaga a guild, não passa a liderança e não nomeia outro.

@@ guerra|4|Guerra de Guilds e Boss Raid|O combate das 19h, a nota de 0 a 100 e o que a reserva faz|guerra guild war gp 19h arena muralha time reserva medalha
Todo dia às **19h** de Brasília. Ninguém precisa estar acordado: o servidor simula a luta com a equipe que cada um deixou salva.
## Quem luta
- O **time**, até 15 por guild. Com 15 membros ou menos, todos entram.
- Só as **64 guilds** mais fortes do dia.
- A sua **equipe de guerra**. Se você nunca salvou uma, vai a de caça.
## A nota
= nota = 60 ÷ √posição de quem ficou de pé + 40 ÷ √posição de quem mais derrubou
A última de pé leva 60, a segunda 42. Esconder ajuda, mas sem brigar ninguém vence. A nota arredondada vira **GP**.
## O prêmio
| Posição no dia | Bônus de XP e loot | No mês, por pessoa do time |
| 1º | +10% | 100 diamantes |
| 2º | +9% | 50 |
| 3º | +8% | 35 |
| 4º | +7% | 25 |
| 5º | +6% | 20 |
| 6º | +5% | 15 |
| 7º | +4% | 10 |
| 8º | +3% | 5 |
| 9º | +2% | |
| 10º em diante | +1% | |
## Nível pesa menos aqui
Acima do 150 o nível é espremido: 1.000 conta como 219 e 10.000 como 347. **Potência, qualidade e tipo** decidem mais que nível. O TM AoE não vale, o Z-Move vale.
## A reserva
Enquanto o time briga, a reserva enfrenta um chefe da Outland. Se derrubar, a guild **inteira** ganha mais 5% até o dia seguinte.
## As muralhas
A arena começa dividida em quatro. Cada muro cai quando um dos lados fica com 4 guilds ou menos.

@@ casa|4|Casa e XP dividido|Fazer vários pokemon subirem com uma caça só|casa xp share exp share posto boneco chave craft número equipe dividir
Três coisas dividem XP, e **nenhuma tira** do pokemon que luta: ele continua com 100%.
| Fonte | Quanto | Para quem |
| Equipe | 5% | Os 4 que não estão lutando. De graça, para todo mundo |
| Item Exp. Share | 5% | Quem estiver segurando, até no Depot |
| Casa | 25% a 100% | Quem estiver no posto |
Equipe e item somam. Casa não soma com nenhum dos dois.
## As cinco casas
{{casas}}
## Como conseguir
1. Junte 10 Fragmentos de Chave na [[outland]] ou compre no mercado.
2. No Centro, fale com o **Professor Carvalho**, em **Fabricar Casa**. A raridade é sorteada.
3. Cinco comuns viram uma incomum, e cinco incomuns viram uma rara. Mítica e lendária só saem no sorteio.
Você pode ter quantas quiser, com até **5 em uso**.
## Usar bem
- Ponha no posto quem **não** está lutando. O pokemon ativo não recebe a própria fatia.
- A fatia é do XP da área onde você está. Cace na melhor área e o do posto sobe junto.
- Só vale para quem está na equipe ou na Coleção.
>> Use a casa para levar pokemon de nota 3,5 ou mais até o **nível 50**, que é o piso do mercado. Um depois do outro, sem parar de caçar.

@@ bicicleta|4|Bicicletas|Quanto cada uma acelera e quando vale comprar|bicicleta bike velocidade andar rápido fragmento
Boa parte da caça é caminhada entre um bando e outro. A bicicleta encurta **só** esse pedaço.
{{bicicletas}}
O passo mais rápido não vira o mesmo tanto de derrotas: a luta e a pausa entre ondas continuam iguais. Quem ganha mais é quem mata rápido, com golpe em área.
## Conseguir
10 Fragmentos de Bicicleta, da [[outland]], no Professor Carvalho. A raridade é sorteada. Cinco comuns viram uma incomum, cinco incomuns viram uma rara.
## Usar
Em **Mochila, Itens, Itens Raros**, clique nela. Só a equipada vale, e elas não somam. Trocar tem espera de 5 minutos. Anunciar a equipada tira ela de você na hora.
Não vale em PvP, ginásio, guerra nem chefe.

@@ ovos|4|Ovos e chocadeira|Os três ovos do balcão e a conta de quando compensam|ovo mystery egg chocadeira chocar p2 p3 p4 absorb bulb incubar
| Ovo | Nasce com | Ouro | Demora | Aquecido |
| P2 | potência 2 | 20 milhões | 6 h | 4 h 30 |
| P3 | potência 3 | 120 milhões | 12 h | 9 h |
| P4 | potência 4 | 250 milhões | 24 h | 18 h |
O tempo corre **mesmo com o jogo fechado**. Nasce uma espécie qualquer das que têm área no Mapa, todas com a mesma chance. Nunca lendário, Mega ou da Outland. Shiny pode, na chance normal.
## Chocadeiras
Uma é de graça. Cada outra custa 50 diamantes, até 6, e fica para sempre. Um ovo por vez em cada.
O **Absorb Bulb**, de 3 diamantes, aquece um ovo que já está lá dentro e corta 25% do tempo.
## Vale a pena?
Na bola, um P4 sai 1 vez em 200 capturas. O ovo garante. A espécie é sorte, então o preço de venda também é. Ovo não pode ser vendido a jogadores, e os do prêmio do PvP são iguais aos do balcão.

@@ ovoshiny|4|O Ovo Shiny|O shiny garantido de quem chega longe|ovo shiny fragmento unova garantido 5000
Dez **Fragmentos de Ovo Shiny** viram um ovo que choca em 2 dias e nasce **sempre shiny**.
## De onde vem o fragmento
1. Qualquer área de **Unova para cima**, nível 5.000 ou mais. Começa em 1 por 150.000 derrotas e melhora até 1 por 67.000 no topo de Paldea.
2. O **altar shiny**: 1 shiny vira 1 fragmento. Veja [[sacrificio]].
3. O mercado, na aba Fragmentos.
| Área do nível | Derrotas por fragmento |
| 5.000 | 150.000 |
| 8.000 | 125.000 |
| 10.000 | 117.188 |
| 16.000 | 104.167 |
| 25.000 | 96.154 |
| 40.000 | 83.333 |
| 75.000 | 73.529 |
| 160.300 | 66.964 |
O Loot Boost aumenta. O servidor inteiro solta no máximo 1.000 por dia.
## O que nasce
Espécie sorteada entre as que têm área e arte shiny. Potência sorteada como na captura. O **ovo pronto não vende**, só o fragmento.

@@ sorteio|4|Sorteio que dá para conferir|Como ter certeza de que ninguém escolheu o resultado|sorteio verificável prova justo hash chave honesto
Casa, bicicleta, ovo, shiny de bola, ticket e Arena Mística saem de um sorteio que qualquer pessoa confere.
## A ideia, sem complicar
1. O servidor escolhe uma chave secreta e mostra a **impressão digital** dela antes.
2. O seu navegador manda um número ao acaso. O resultado sai dos dois juntos.
3. Depois a chave é mostrada. Se a impressão digital bate, ninguém trocou nada.
## Onde ver
No dado ao lado de cada casa e bicicleta, e em **Ver a prova**, na ficha do shiny e do lendário. O botão **Verificar sorteio** refaz a conta na sua tela.
Drop de caça e captura comum não têm prova. Só os sorteios da lista acima, feitos depois de 27 de dezembro de 2026.

@@ zmove|4|Z-Move e golpe em área|As duas melhorias que mudam o ritmo da caça|z-move tm aoe área disco peça professor carvalho orre 11x11
As duas são **permanentes** no pokemon e podem ficar juntas.
| | Z-Move | TM AoE |
| O que faz | Um golpe novo de força 2.800, a cada 60 s | Todos os golpes acertam em área |
| Tamanho | 3×3 em volta do **alvo** | 11×11 em volta do **seu** pokemon |
| No PvP | Força 1.800, só no alvo | Não aumenta o número de alvos |
| Feito com | 10 Fragmentos de Z-Move | 10 AoE TM Disk Piece |
## De onde vêm as peças
Dos [[boss|chefes]] e da [[torre]]. Junte 10, fale com o **Professor Carvalho** no Centro e escolha **Craftar**, depois **Aplicar**. As peças vendem no mercado. O disco pronto não.
## Escolhas que não voltam atrás
- O Z-Move é de **um dos tipos** do pokemon na hora de aplicar. Depois fica para sempre, mesmo que ele evolua e mude de tipo.
- Um Z-Move por pokemon.
- **Físico ou Especial** pode trocar a cada 5 minutos, na ficha. Escolha o lado em que o ataque dele é maior.
## Quem merece primeiro
O pokemon que caça o dia inteiro, na **forma final**. O AoE limpa um bando inteiro de uma vez, e daí em diante o que demora é andar: é quando a [[bicicleta]] começa a render.
De Hoenn em diante os selvagens aguentam mais, e os dois passam a fazer falta.

@@ boss|4|Chefes|Os 27, o que cada um dá em cada dia e a conta do time de cinco|boss chefe arena token trio ticket mega fragmento rotação kanto articuno
Uma luta de arena contra um lendário gigante. Custa **1 Boss Token**, e o token não volta se você perder.
## Cinco ou nada
O chefe bate **3 vezes mais** para cada pokemon que falta no nível dele.
| No nível do chefe | Ele bate |
| 5 pokemon | ×1 |
| 4 | ×3 |
| 3 | ×9 |
| 1 | ×81 |
| Nenhum | até ×243 |
Só entre com **cinco** no nível da região. Não é exagero.
## Nível e chance por região
{{bosses}}
## O prêmio gira todo dia
Cada região tem três chefes e três prêmios, e às **18h** cada prêmio passa para o chefe seguinte:
- **TM**: Fragmento de Z-Move e AoE TM Disk Piece.
- **Mega**: fragmentos de Mega Stone, comum e shiny.
- **Tickets**: Mystic Ticket e Safari Ticket.
Os três ficam abertos sempre. Veja na janela do Boss qual dá o prêmio que você quer **hoje**.
## Como vencer
- A tabela de tipos vale inteira, **imunidade também**. Um Voador não leva nada do golpe de Terra do Groudon.
- O Loot Boost **não** vale.
- A recarga não zera na entrada. Espere no Centro o golpe forte voltar.
- O nível do chefe é fixo. Quanto mais você sobe, mais fácil ele fica.
>> Token também é dinheiro. Antes de gastar, compare: a chance do prêmio vezes o preço dele contra o preço do token. A página do [[i:Boss Token]] mostra o de hoje.

@@ raid|4|Raid Gigantamax|O boss de segunda que o servidor enfrenta junto|raid gigantamax segunda 20h inscrição semanal bônus
Toda **segunda às 20h**. Você se inscreve, o servidor luta, todo inscrito ganha.
1. De terça ao meio-dia até **segunda às 16h**, entre em **Boss, Semanal** e pague 1 Boss Token.
2. Monte até 5 pokemon. Pode trocar até segunda às 20h. Não precisa estar online.
3. Receba XP e farm a mais por **12 horas**.
| Vida que sobrou | XP | Farm |
| 100% | 0 | 0 |
| 80% | +5% | +1% |
| 50% | +12% | +3% |
| 20% | +18% | +4% |
| 0% | +20% | +5% |
O raid não mexe na vida dos seus pokemon nem dá XP a eles.
>> Deixe a melhor área pronta para segunda à noite e ligue os outros boosts junto: eles multiplicam.

@@ torre|4|Torre Eterna|100 andares sem poção: custo, XP ×5, escolhas e até onde subir|torre eterna andar chefe xp 5x token eternatus 18h título
**Uma entrada por dia**, que renova às **18h**. Lá dentro cada selvagem paga **5 vezes** o XP, mas **nada cura**: nem poção, nem revive, nem subir de nível.
## Quanto custa e que nível pede
| Até o andar | Boss Token | Nível dos selvagens lá |
| 10 | 1 | 400 |
| 20 | 2 | 1.280 |
| 30 | 3 | 2.160 |
| 40 | 4 | 3.920 |
| 50 | 5 | 5.680 |
| 60 | 6 | 7.440 |
| 100 | 10 | 20.000 |
Escolha o andar que a equipe aguenta **sem poção**. O token não volta, mas o que você ganhou na subida fica, mesmo perdendo. E cair na Torre **não tira XP**.
## XP de cada andar
| Andar | Cada selvagem | O chefe |
| 1 | 1.240 | |
| 10 | 230.020 | 2,3 milhões |
| 20 | 984.470 | 9,8 milhões |
| 30 | 1,89 milhão | 18,9 milhões |
| 60 | 8,88 milhões | 88,8 milhões |
| 90 | 20,8 milhões | 208 milhões |
Antes dos seus boosts, que multiplicam por cima.
## As escolhas
- Depois de andar **comum**: +10% de dano ou −10% de dano recebido, só no próximo andar. Com mais de 60% da vida, vá de dano.
- Depois de **chefe**: curar 15% de todos, reviver um com 5%, ou dar golpe 3×3 a um pokemon até o fim. Time inteiro com mais de 45% da vida? Dê o 3×3 ao mais forte.
## Regras que pegam gente
- A equipe fica **travada**. Entre com os cinco melhores.
- Z-Move e AoE não funcionam.
- A recarga corre mesmo fora de campo, diferente da caça. Trocar de pokemon é bom aqui.
- Dia Sazonal, Prey e Bestiário não valem.
- Captura e shiny têm +5%, e contam para o Top Catch.
- Caiu a internet? Volta no mesmo andar até as 18h.
## O que os chefes soltam
| Andar | TM, Z-Move e Mega, cada | Mega Shiny e Safari, cada | Mystic Ticket |
| 10 | 1% | 0,5% | 0,0005% |
| 30 | 2,5% | 1% | 0,0015% |
| 60 | 4,5% | 2,25% | 0,003% |
| 90 | 7,5% | 4,25% | 0,01% |
| 100 | 10,5% | 7,75% | 0,05% |
## Prêmios de fama
Andar 20, 60 e 100 dão título e roupa para sempre. No ranking da semana vale o andar mais alto, e no empate o menor tempo: 50 diamantes ao primeiro, 20 até o décimo e 5 até o centésimo.`+'\n'+`@@ mistico|4|Arena Mística|O ticket mais raro do jogo: um lendário, uma bola e 25 segundos|mystic ticket lendario arena mistica mitico capturar lendário
O **Mystic Ticket** abre uma sala com um lendário ou mítico sorteado, no **seu** nível de treinador. Derrubou, você joga **uma** bola.
## De onde vem
Do chefe que está com os **tickets** no dia. É 0,0005% em Kanto e cresce o mesmo tanto a cada região: 1 vitória em 200 mil em Kanto, 1 em 50 mil em Sinnoh. Também sai dos chefes da [[torre]]. Ele **vende** no mercado.
## A chance da bola
| Bola | Chance | Com Capture Boost |
| Poke Ball | 0,10% | 0,20% |
| Great Ball | 0,20% | 0,40% |
| Super Ball | 0,30% | 0,60% |
| Ultra Ball | 0,40% | 0,80% |
| Beast Ball | 0,50% | 1,00% |
A chance é a mesma para todo lendário.
## Antes de usar
- Equipe cheia de vida, no Centro, com pelo menos uma bola. Leve Beast Ball.
- Ligue o Capture Boost: ele dobra.
- O lendário luta com vida e dano de selvagem, e com o ×4 dele. Se a equipe cair ou você sair, o ticket se perde.
- A internet caiu? Você tem 10 minutos para voltar ao mesmo ponto.
- Depois de derrubar são **25 segundos** para escolher a bola. Passou, o jogo joga a melhor que você tiver.
## Vender ou usar?
Com a melhor bola e o boost, 99 em cada 100 tickets terminam sem lendário. Se o preço do ticket no mercado já resolve um problema seu, vender é o caminho seguro. Usar é loteria.

@@ safari|4|Safari|Uma hora em que toda espécie aparece e cada derrota vira bola|safari ticket capturar todas especies nivel 1 top catch shiny boost
Cada **Safari Ticket** vale **60 minutos** num mapa em que cada aparição é uma espécie sorteada. Ficam de fora só lendários, Megas e Outland. É o melhor lugar do jogo para [[captura|capturar]] e para o Top Catch.
## Por que é tão bom
- Os selvagens vêm no **nível 1**. Qualquer golpe derruba, então o tempo inteiro vira bola.
- **+15%** de captura e **+15%** de shiny, multiplicando os outros boosts.
- O capturado nasce com o **dobro** do nível normal: 40, 80 ou 200. Nível 80 e 200 já passam do piso do [[mercado]], faltando só a nota.
- O XP Boost **congela** lá dentro. Você não perde tempo dele.
## O que ele não dá
Nem XP, nem ouro, nem item. Só captura.
## Vários de uma vez
Dá para entrar com até 24 tickets. A cada **6** juntos vêm 30 minutos grátis: 6 tickets dão 6 h 30.
## Cuidado com a saída
Sair por vontade própria ou o time cair acaba com tudo, e o tempo que sobrou se perde. Cair a internet não acaba, mas o relógio continua correndo.
## De onde vem o ticket
Dos chefes no dia dos tickets: 0,5% em Kanto, mais 0,5% por região. Também da Torre e das [[questspvp|quests de PvP]], mas esse da quest não se vende e é gasto primeiro.
>> Entre com o bolso cheio. Uma hora de corpos no chão pede centenas de bolas, e sem bola o Safari é só um passeio. Ligue Capture Boost e Shiny Boost antes, e de preferência num começo de semana, para encher o Top Catch.

@@ mega|4|Mega Evolução|As 95 Megas, a pedra que você escolhe e quanto custa voltar atrás|mega evolução stone fragmento shiny retroceder charizard x y
Mega não é um bônus. Ela **troca** o pokemon pela outra forma: desenho, atributos de base e, em muitas, os tipos. IV, qualidade, potência e refino continuam.
## O caminho
1. Vença o [[boss|chefe]] que está com as **Megas** no dia. Kanto dá 0,65% de fragmento comum e 0,5% de shiny, e cada região soma o mesmo de novo.
2. Junte **10** iguais. Dá para comprar no mercado.
3. No Professor Carvalho, na bancada Mega, escolha a pedra da espécie que **você** quiser. Não há sorteio.
4. O botão dourado aparece no pokemon.
## Comum e shiny
Pokemon shiny só aceita a pedra **shiny**, e continua shiny. A comum é recusada de propósito.
## Seis espécies com duas Megas
Charizard (X e Y), Raichu (X e Y), Mewtwo (X e Y), Absol, Garchomp e Lucario (a comum e a Z). Cada uma tem a sua pedra.
## Voltar atrás
**Retroceder** custa 1 bilhão de ouro e a pedra não volta. Antes de gastar, veja na Calculadora do jogo o **Potencial na Mega Evolução**.
## Bom saber
- A nota sempre sobe.
- Os tipos podem mudar: a Mega Gyarados vira Água e Sombrio. Muda a vantagem e muda a pedra do refino.
- Mega não aparece em área nenhuma e não evolui de novo.
- Só os **fragmentos** vendem. A pedra pronta fica com quem fez.

@@ npc|5|O balcão do NPC|O que comprar, o que vender e a conta exata do preço de um pokemon|npc market vender comprar preço pokemon ouro balcão poção bola
Compra e vende em **ouro**, sem taxa e sem limite. Abra em **Market**.
## Comprar
Bolas, poções, revives e os três ovos. O botão **Máx** leva o que o seu ouro paga, até 9.999 por vez. Boss Token não vende aqui.
## Vender pokemon
= preço = valor da espécie × (1 + nível ao capturar ÷ 50) × qualidade × 10 se for shiny
- O valor da espécie vai até **64.907**.
- O **nível ao capturar** é o da espécie, de 1 a 100. Treinar o pokemon **não** aumenta nada.
- **Evoluir também não**: ele vende pela espécie em que foi capturado.
- **Potência não conta**. P3, P4 e P5 valem muito mais com um jogador.
O NPC não compra item. Pedra e token vão para o [[mercado]].
## Vender tudo sem perder o que é bom
1. Ligue a **Auto Coleção** no botão da estrela: Lendário, Shiny, P4 ou mais e **Nota mínima 3,5**.
2. Ligue também o **Potencial de Nota**. Ele guarda quem só chega a 3,5 depois de evoluir.
3. Agora sim, venda o Depot inteiro.
Se um pokemon especial estiver na lista, o jogo pergunta uma segunda vez. Leia os nomes antes de confirmar.
## A Coleção e as pastas
Quem está na Coleção não sai em venda nenhuma do NPC, mas ainda pode ir ao mercado e aos times. Dá para separar em até 5 pastas.
!! A **Lixeira** das automações apaga bola, poção e revive para sempre. Não vende.

@@ mercado|5|O mercado entre jogadores|Tudo que pode ser vendido, as travas, as taxas e como a fila funciona|mercado rmt comunidade vender anunciar taxa comissão preço gema ouro anuncio comprar
É onde o que você junta vira **ouro** ou **gemas**. Abra em **RMT**, no topo.
## O que entra
| Pode vender | Não pode |
| Pedras que **caíram** para você | Pedras que você comprou |
| Boss Token, Mystic Ticket, Safari Ticket | Os que vieram de quest de PvP |
| Fragmentos de tudo e peças de TM | O item pronto: Z-Move, disco, Mega Stone, Shiny Stone, ovo |
| Casas e bicicletas | Diamante e o que ele compra |
| Pokemon nível **50+** e nota **3,5+** | O inicial |
| Shiny, P5 e lendário, de qualquer nível e nota | |
Shiny só por **gemas**.
## As travas
| Regra | Valor |
| Anúncios abertos ao mesmo tempo | 20 |
| Pokemon anunciados ao mesmo tempo | 10 |
| Anúncios do mesmo item | 1 |
| Espera até poder ser comprado | 2 minutos |
| Mudar o preço | a cada 30 minutos |
| Anunciar de novo o que saiu | 30 minutos |
## As taxas
{{taxas}}
No pokemon por gemas a taxa é por faixa. Vendendo por 10.000, os primeiros 500 pagam 13%, o pedaço até 5.000 paga 10% e o resto 7,5%: você recebe **9.110**.
## Como a fila funciona
Nos **itens** aparece primeiro o menor preço, e no empate quem anunciou antes. Por isso cobrir o preço por 1 só serve até o próximo fazer igual, e cada mudança de preço põe você de volta nos 2 minutos de espera.
Nos **pokemon**, mudar o preço leva o anúncio ao topo de novo.
## Comprar com segurança
- **Comprar em quantidade** junta os anúncios mais baratos e mostra o total antes.
- Se o preço subir entre o seu clique e a compra, o jogo **recusa**.
- Nos 3 primeiros segundos depois da espera, todos os pedidos entram num sorteio com a mesma chance. Clicar mais vezes não ajuda.
- A **★** guarda o anúncio e avisa quando o preço muda.
- Pokemon comprado chega na Coleção.
## Quando o dinheiro cai
Na próxima vez que você abrir o jogo, ou em até 1 minuto se já estiver dentro.

@@ vender|5|A arte de vender|O passo a passo para vender mais rápido e por mais dentro do jogo|vender dica estrategia preço rápido melhor como ganhar gema dinheiro anuncio nota guardar
Quatro perguntas, sempre nesta ordem. A página **Dinheiro, Vender** do QG responde as quatro por você.
## 1. Serve para mim?
Pokemon melhor que o da equipe, pedra que falta para evoluir, fragmento que completa 10: use primeiro. Uma casa ou bicicleta rende todo dia, e os 10 fragmentos só uma vez.
## 2. Para onde vai?
| O que é | Destino |
| Nota menor que 3,5, comum, P1 ou P2 | [[npc]] |
| Nota de 3,5 a 4,0 | [[sacrificio]], a não ser que a espécie seja procurada |
| Nota de 4,0 ou mais, nível 50 | [[mercado]] |
| Nota boa, nível baixo | Um posto de [[casa]] até o nível 50, e depois mercado |
| P4 com nota alta, P5, shiny, lendário | Mercado, por gemas |
| Pedras, tokens, fragmentos | Mercado, sempre |
## 3. Ouro ou gema?
A taxa do item é a mesma, 15%. Compare pelo quanto de ouro custa uma gema hoje: o QG mostra esse número. Se o item vende por ouro acima dele, venda em ouro. Abaixo, em gema.
## 4. Que preço?
- **Tem pressa:** o menor anúncio, menos um pouco. Vende no mesmo dia.
- **Sem pressa:** a média vendida nos últimos 7 dias. O próprio jogo preenche nos dois atalhos do anúncio.
- **Muita quantidade:** ponha o lote inteiro. O comprador leva pedaços, e você continua na fila.
Não mude o preço toda hora: são 30 minutos de trava e mais 2 de espera a cada troca.
## O que mais atrapalha
1. **Lugares ocupados** por anúncio parado. São 20 no total e 10 de pokemon. Depois de 3 dias sem vender, baixe ou retire.
2. **Diária esquecida**: cada pokemon custa 100.000 de ouro por dia. Um que não passa de alguns milhões não paga uma semana na vitrine.
3. **Vender fragmento um a um.** Quem compra quer 10. Junte antes.
4. **Chat pago** custa 10 milhões. Só para peça única e cara.
>> Os quatro bolsos ajudam: cada conta tem os seus 20 lugares. Ponha itens diferentes em contas diferentes e a vitrine fica quatro vezes maior.

@@ gemas|5|Gemas|O que são, quanto valem e o caminho até o saque|gema saque sacar depositar usdt valor real dinheiro solana minimo 1000
A única moeda do jogo que volta a ser dinheiro. Ela não cai de nada: nasce de um depósito, circula pelo mercado e sai pelo saque.
## Como você consegue
- Vendendo no [[mercado]] por gemas.
- Terminando o mês entre os 2.000 primeiros do [[pvp]].
- No pódio dos [[campeonatos]].
- 5% do que um indicado seu depositar.
## Os números
| | |
| Comprar 1 gema | US$ 0,01 |
| Sacar 1 gema | US$ 0,009 |
| Saque mínimo | 1.000 gemas por conta |
| Taxa da rede | por conta do jogo |
## Como é o saque
1. No RMT, clique em **Saque** e cole o endereço da **sua** carteira, na rede **Solana**.
2. Confira letra por letra. Transferência feita não volta.
3. A equipe do jogo confere cada pedido. Não há prazo garantido.
## O que trava um saque
- Outra conta na mesma internet que não está **vinculada** à sua. Veja [[contas]].
- Pedido recusado antes. É preciso abrir um chamado no suporte.
- Endereço que pede memo. O jogo não tem esse campo.
O QG só faz a conta. Endereço, senha e saque são sempre com você, direto no jogo.

@@ loja|5|Loja de diamantes|O que vale a pena comprar com diamante ganho de graça|loja diamante vip boost comprar skin outfit beast ball escape rope absorb
Diamante é consumo: gastou, acabou. Não vende e não saca. Dá para ganhar sem pagar, e [[gratis]] conta como.
## O que existe
| Coisa | Diamantes | Efeito |
| VIP | 10 por 30 dias | +50% de XP nos dois níveis e todas as automações |
| Boosts | varia | XP, XP Pokemon, Loot, Captura e Shiny, de 1 hora a 30 dias |
| Passe Premium | 50 | 30 dias de prêmio em dobro. Veja [[passe]] |
| Segunda cartela de Prey | 100 | Para sempre |
| Chocadeira | 50 | Para sempre, até 6 |
| Boost dos Atrasados | 50 a 1.000 | Veja [[atrasados]] |
| Absorb Bulb | 3 | Corta 25% de um ovo |
| Escape Rope | 1 | Sai da luta na hora |
| Name Tag | 15 | Nome para um pokemon, um uso |
| Skin ou roupa | 30 | Só enfeite |
## Regras boas de saber
- Comprar o mesmo boost **soma tempo**, não força.
- Tipos diferentes rodam juntos e se multiplicam.
- O **Pacote de Suprimentos** é o que dá mais bola por diamante, uma vez por semana.
## Com poucos diamantes
O VIP vem antes de tudo: 10 diamantes, e o voto de cada dia já paga. Depois, primeiro o que é para sempre, depois o que é por tempo. Com 50, o Passe Premium devolve cerca de 20 dias de VIP dentro do mês, espalhados entre os prêmios.

@@ gratis|5|Diamante de graça|Todos os caminhos sem pagar, do mais fácil ao mais difícil|diamante gratis votar voto discord tag idle indicar convite codigo resgatar
| Caminho | Ganha | Esforço |
| Votar no IdleHub, 1 vez por dia | 1 a cada 2 votos | 1 minuto |
| Tag **IDLE** no perfil do Discord | 5 na hora e 5 a cada 10 dias seguidos | nenhum |
| Terminar a semana no Top Catch até 100º | 5 a 50 | caçar espécies |
| Torre Eterna, até 100º da semana | 5 a 50 | subir |
| Showdown, pódio | 100, 50 ou 30 | um bom time |
| PvP Ranqueado, até 50º da semana | 25 a 300 | muito |
| Guild no fim do mês | 5 a 100 | guild forte |
| Convidar para o Discord | 5 com 1 pessoa, 10 com 5 | amigos |
| Indicar jogador | 10% do que ele comprar | amigos |
## Votar
Clique na urna, na coluna do seu retrato. Entre com uma conta Google e confirme. Só **um voto por dia** vale para cada nick.
## A tag do Discord
Precisa de conta de Discord com mais de 1 ano. Tirou a tag, a contagem zera. Um Discord fica preso a **uma** conta do jogo, para sempre.
## Códigos
Os prêmios do Discord chegam como código. No chat do jogo, escreva **/resgatar** e o código.
>> Votar e manter a tag dão uns 30 diamantes por mês sem jogar nada a mais. Em dois meses é um Passe Premium.

@@ passe|5|Passe de Batalha|O prêmio de cada dia, os dias de estrela e o que o Premium devolve|passe batalha premium diario login resgatar premio vip 30 dias
Abre no nível **10**. São 30 dias, um resgate por dia, e o dia vira à **meia-noite** de Brasília.
!! Faltou um dia, a trilha volta ao começo. É o prêmio mais fácil de perder do jogo.
## Os melhores dias
| Dia | De graça | No Premium |
| 7 | 1 milhão e Loot Boost 1 h | 3 milhões e três boosts de 6 h |
| 14 | 1,5 milhão e XP Boost 2 h | 4 milhões e Loot Boost 6 h |
| 18 | Shiny Boost 1 h | Shiny Boost 3 h |
| 21 | 2 milhões e Capture Boost 2 h | 5 milhões, Captura e Loot 6 h |
| 28 | 3 milhões e Shiny Boost 2 h | 7 milhões, Shiny e Captura 6 h |
| 30 | 1 Boss Token, 5 milhões e 50 bolas | 10 milhões, Shiny e Captura 12 h, 7 dias de VIP |
## Premium
Custa 50 diamantes por 30 dias e não depende do VIP. Dá VIP de 3 dias nos dias 1, 10, 20 e 29, e de 7 dias no 30. **Não paga o que já passou**, mas a trilha é um ciclo: começar no dia 6 dá os mesmos 30 prêmios, em outra ordem.
Nada do Premium vai ao mercado.
>> Quem tem quatro contas resgata quatro vezes. O QG avisa antes da meia-noite a conta que falta.

@@ taxas|5|Todas as taxas|O que o jogo desconta, num quadro só|taxa comissão desconto cobrar custo quanto paga
{{taxas}}
| Outras cobranças | Quanto |
| Mandar ouro a um amigo | 15% do envio |
| Diária de pokemon à venda | 100.000 de ouro |
| Anunciar no chat | 10 milhões de ouro |
| Time inteiro desmaiado | 10% do XP do nível |
| Comprar e vender no NPC | nada |
| Loja de diamantes | nada além do preço |
| Jogar o PvP | nada |
Entre as suas contas, mandar ouro também queima os 15%. É melhor gastar o ouro na conta em que ele caiu.

@@ pvp|6|PvP Ranqueado|Os oito ranks, a vaga no topo e a partida que roda sozinha|pvp ranqueado rank pr bronze prata ouro platina diamante mestre challenger temporada fila 150
Abre no nível **150**. Você monta cinco, entra na fila e a luta acontece sozinha. Não custa nada, e perder não tira XP, só pontos.
## O tabuleiro
São 5 fileiras, e a sua equipe nasce junta nas casas que você escolheu.
- **Corpo a corpo** vai na frente, colado no meio.
- **À distância** acerta a 2, 3 ou 4 casas. Quanto maior o alcance, mais atrás.
- Cada um ataca o inimigo **mais perto**. Na diagonal ele conta como um pouco mais longe.
- A vida de todos vale 1,5 vez.
O alcance é da **espécie**. Se você não escolher casas, **Auto-posicionar** faz um arranjo razoável.
## Os ranks
| Rank | Pontos |
| Bronze | 0 a 299 |
| Prata | 300 a 599 |
| Ouro | 600 a 899 |
| Platina | 900 a 1.199 |
| Diamante | 1.200 a 1.499 |
| Mestre | 1.500 e entre o 251º e o 500º |
| Grão Mestre | 1.500 e entre o 101º e o 250º |
| Challenger | 1.500 e entre os 100 primeiros |
Dentro de cada um, a divisão III é melhor que a I. As 5 primeiras partidas são de posicionamento.
## Os pontos
Ganhar de alguém acima paga muito. Perder para alguém abaixo custa muito. A derrota tira só **70%** do que a vitória daria, então com perto de metade de vitórias você já sobe.
## Prêmio da semana
Zera todo sábado, 23h59. Só recebe boosts e diamantes quem jogou nas últimas 24 horas.
| Posição | Boosts | Diamantes |
| 1º | quatro boosts por 3 dias | 300 |
| 2º e 3º | quatro por 2 dias | 200 |
| 4º a 10º | quatro por 1 dia | 100 |
| 11º a 20º | quatro por 18 h | 50 |
| 21º a 50º | XP dos dois por 18 h | 25 |
| 51º a 100º | XP dos dois por 12 h | |
Até o 100º vêm ainda 2 ovos P4. Abaixo disso o ovo depende do rank: de um P2 no Prata até dois P3 e um P4 no Grão Mestre. **Basta terminar o posicionamento e ficar no Prata** para ganhar um ovo de 20 milhões toda semana.
## Prêmio do mês, em gemas
Metade da comissão do mercado em gemas volta para os **2.000** primeiros do mês: os 100 primeiros dividem metade disso. É preciso ter 10 partidas válidas e conta com 7 dias.
## Quem para cai
Com 1.500 pontos ou mais, 24 horas sem jogar derrubam você para baixo dos 1.500.
## Cinco formações
Guarde cinco times. Cada um só muda a cada 30 minutos, mas **trocar qual está em uso** é na hora. O VIP pode rodar entre eles sozinho.
>> Contas da mesma internet podem cair uma contra a outra, e essa partida vale zero.

@@ passivas|6|As 18 passivas|O efeito que dá um papel aos pokemon mais fracos no PvP|passiva pvp burn poison freeze paralyze rain dance swarm intimidate recover dig charm efeito
São **304 espécies** com uma passiva no PvP. Têm passiva as últimas formas de base somada até 500 que não são lendárias e não têm Mega. Os mais fortes do jogo não têm: a passiva é o que equilibra.
## Quando cada uma sai
- **Reforço**: no segundo zero, vale a luta toda.
- **Ciclo**: no segundo zero e de novo cada vez que ele usa todos os golpes.
- **Cura**: quando alguém do time passa da metade da vida.
## A lista
| Tipo | Nome | O que faz | Quando |
| Pedra | Rocky Helmet | Devolve 20% do dano recebido | Reforço |
| Água | Rain Dance | +20% de dano e recarga 10% mais rápida para os aliados até 500 | Reforço |
| Inseto | Swarm | +35% de dano, mais 5% por outro Inseto, até 50% | Reforço |
| Dragão | Intimidate | O time toma 10% menos, se ele for o único Dragão | Reforço |
| Aço | Iron Defense | +35% nas duas defesas | Reforço |
| Fogo | Burn | Tira 20% da vida em 5 segundos | Ciclo |
| Veneno | Poison | Tira 18% em 12 segundos, do mais longe | Ciclo |
| Gelo | Freeze | Congela 2,5 segundos, e o alvo toma 20% a mais | Ciclo |
| Elétrico | Paralyze | Atrasa as recargas, e 1 em 4 ataques falha por 12 segundos | Ciclo |
| Planta | Leech Seed | Drena 15% em 10 segundos e cura quem plantou | Ciclo |
| Terra | Dig | Escapa do próximo golpe de força 600 | Ciclo |
| Psíquico | Confusion | O próximo golpe do alvo acerta um aliado dele | Ciclo |
| Fantasma | Fear | O alvo recua 4 segundos sem atacar | Ciclo |
| Lutador | Rock Smash | O alvo perde 20% das defesas por 15 segundos | Ciclo |
| Voador | Whirlwind | Empurra para o fundo e tira 15% da vida | Ciclo |
| Sombrio | Assurance | Tira 25% da vida, mais um quarto do que já falta | Ciclo |
| Fada | Charm | Puxa o mais longe para a frente e tira 10% | Ciclo |
| Normal | Recover | Cura 20% do mais ferido | Cura |
## Combinações
- **Chuva com Insetos**: Swarm e Rain Dance somam 55% de dano.
- **Vários Veneno**: cada um envenena um inimigo diferente.
- **Dois Recover**: curam duas vezes.
- **Duas Rain Dance**: valem como uma. Não repita.
- **Fada com corpo a corpo**: puxa o atirador para perto de quem bate.
## Onde não vale
Na caça, no Raid e na Guerra de Guilds. O tipo do alvo não importa: Paralyze pega até em Terra.
A página de cada pokemon diz se a base dele passa de 500.

@@ questspvp|6|Quests de PvP|Cinco por dia, oito por semana e o que cada uma paga|quest missão pvp diaria semanal premio ovo token resgatar
Só contam partidas **ranqueadas** que valem pontos.
## De cada dia
| Missão | Meta | Prêmio |
| Jogar | 100 | 5 milhões |
| Vencer | 30 | 1 Boss Token |
| Vencer com o tipo do dia no time | 10 | 1 ovo P2 |
| Causar dano | 500.000 | 75 Beast Ball |
| Derrubar adversários | 200 | 5 milhões |
| As cinco | | 1 ovo P3 |
Aqui o tipo do dia vale de **meia-noite a meia-noite**, diferente da caça.
## De cada semana
| Missão | Meta | Prêmio |
| Jogar | 2.500 | 1 Safari Ticket |
| Vencer | 1.000 | 3 Boss Token |
| Vencer com 5 tipos diferentes | 100 | 1 ovo P3 |
| Vencer sem Mega | 100 | 1 ovo P3 |
| Vencer com 3 do mesmo tipo | 100 | 30 milhões |
| Vencer seguidas | 10 | VIP de 1 dia |
| Vencer sem shiny | 100 | 1 ovo P4 |
| Vencer com os 4 alcances | 50 | 2 Boss Token |
| As oito | | 1 ovo P4 |
Os prêmios ficam presos à conta. Completou e esqueceu? Caem sozinhos quando a missão renova.
>> Um time só resolve várias: sem Mega, sem shiny, com 5 tipos e os 4 alcances. Cada vitória dele soma em quatro missões de uma vez.

@@ treino|6|Amistoso e Treinamento|Testar um time sem arriscar nada|amistoso treino testar amigo desafio bancada simular
## Treinamento
Na aba do PvP. Você monta os dois lados, até 5 contra 5, e assiste. Não gasta nem ganha nada, e os seus pokemon entram como cópia. O botão **+ Teste** inventa um pokemon de qualquer espécie, nível, potência e IV. Uma luta a cada 5 minutos.
Serve para responder:
- Quem é mais forte de verdade entre dois parecidos?
- O meu time vence aquele que me venceu?
- Vale a pena refinar, ou um P2 melhor resolve?
## Amistoso
Pela conversa com um amigo que esteja online. Vale a honra. Depois de cada um, os dois esperam 5 minutos. A gravação fica 30 minutos na conversa.

@@ campeonatos|6|Mundial e Amador|Datas, quem entra, equipe e a premiação em gemas|campeonato mundial amador torneio premio gemas inscrição chave bracket dia 15 31
| | Mundial | Amador |
| Lutas | último dia do mês, 0h | dia 15, 0h |
| Inscrição | do dia 16 ao 29 | do dia 1 ao 13 |
| Nível do treinador | 300 | 100 |
| Shiny, P5 e lendário | podem | não podem |
| 1º lugar | 20.000 gemas | 5.000 |
| 2º | 10.000 | 2.500 |
| 3º | 5.000 | 1.000 |
## Como é
Perdeu uma vez, cai para a chave de baixo. Perdeu de novo, sai. Uma rodada a cada 5 minutos, sem ninguém online. A posição na chave vem dos seus pontos de [[pvp]] no **mês**.
## O dia de análise
Na véspera a chave já está publicada e a equipe **ainda pode mudar**, até as 23h. É a hora de olhar o adversário e ajustar.
## Não esqueça
- Quem não escolhe equipe luta com a do PvP, que todos veem no perfil. Escolha uma só para o campeonato, que fica escondida.
- Pokemon vendido ou anunciado sai do time.
- Dá para se inscrever nos dois.
>> O Amador foi feito para quem está começando. Com nível 100 você já entra, e shiny e P5 dos outros ficam de fora.

@@ showdown|6|Showdown de quarta|O torneio semanal em que nível alto não ajuda|showdown quarta 21h semanal diamante torneio nivel 150 teto
Toda **quarta às 21h**. Inscrição de graça, a semana inteira, até quarta às **20h**. Pede nível **100**.
## O que iguala todo mundo
- O nível conta só até **150**.
- Não entram shiny, P5, lendário, Outland, nem quem tem Z-Move ou TM AoE.
- **Entram** Mega, quantas quiser, e espécie repetida.
Sobra o que dá para montar com paciência: IV, qualidade, potência até P4, refino e um bom tabuleiro.
## Prêmio
100, 50 e 30 diamantes, se houver pelo menos 8 participantes. Quem chega ao pódio só por falta do adversário não recebe.
## A trava
Às 20h a equipe vira uma foto. O que você mudar depois não conta. Diferente do Mundial, aqui não dá para ver a chave antes.

@@ ginasios|6|Ginásios|18 pódios e o bônus de dano de quem chega neles|ginasio lider tipo dano 25% desafiar podio
Um por tipo. O pódio dá **dano na caça e nos chefes** para todo pokemon daquele tipo:
| Lugar | Dano |
| 1º, o líder | +25% |
| 2º | +10% |
| 3º | +5% |
Não soma: líder de dois tipos continua com 25%.
## Montar o time
Até 5 pokemon do tipo, **sem repetir espécie**. Cada pokemon defende um ginásio só. Pede nível 150. Eles continuam livres para caçar.
## Subir
- 2º e 3º lugar são os times mais **fortes**, refeitos a cada minuto. Basta salvar um time forte.
- O 1º só muda por **desafio**. Cada ginásio tem espera de 24 horas, e um não trava o outro.
>> Registre um time em **todos** os tipos em que tiver cinco, mesmo fraco. Tipos pouco disputados têm pódio mais fácil, e 5% de dano para sempre não custa nada.

@@ ranking|6|Os placares|O que cada ranking conta e quais pagam|ranking rank top treinador coins gemas bosses medalha premio mensal
| Placar | O que conta | Paga |
| Treinadores | nível | diamantes, por mês |
| Coins | ouro na conta | diamantes, por mês |
| Bosses | vitórias | diamantes, por mês |
| Gemas | gemas na conta | diamantes, por mês |
| Top Catch | espécies com bola | diamantes, por semana |
| Torre Eterna | andar mais alto | diamantes, por semana |
| PvP Ranqueado | pontos | boosts e diamantes, por semana |
| PvP Mensal | pontos somados | gemas, por mês |
| Guild | pontos de guerra | bônus no dia e diamantes no mês |
| Pokemon Forte | poder | uma coroa |
| Medalhas | melhor da guerra | um selo |
## Os do mês
Treinadores, Coins e Bosses: 100 diamantes ao 1º, 50 até o 10º e 25 até o **100º**. Gemas: 500, 250, 100 e 50 até o 10º. Vale a posição à meia-noite do dia 1º.
## Selos
O primeiro de cada placar usa um selo no chat. Ele passa sozinho para quem ultrapassar.

@@ chat|1|Chat, amigos e conversas|Os quatro canais, os comandos e o que não pode escrever|chat amigo mensagem comando canal comercio link bloquear hunt ticket guia
Abre no nível **10**. Os canais são **Mundo**, **Comércio**, **Dúvidas** e **Guild**.
## Ritmo e regras
- Uma mensagem a cada 30 segundos nos abertos, e a cada 5 na guild e nas conversas.
- **Link não passa** em lugar nenhum. Se alguém oferece um, é golpe.
- Ofensa pesada é barrada. Nome e apelido não aceitam palavrão nenhum.
## Comandos úteis
| Escreva | Acontece |
| /hunt | Abre a Melhor hunt, do VIP |
| /ticket | Caminho do suporte |
| /xp | Calculadora de XP da comunidade |
| /ideia | Onde mandar sugestão |
| /resgatar | Usa um código de prêmio |
## Amigos
Cabem 300. Na conversa dá para mandar ouro (com 15% de desconto), mostrar um pokemon e chamar para um [[treino|amistoso]]. As conversas somem depois de 7 dias.
Clique no nome de quem incomoda e escolha **Ignorar**.

@@ rotina|7|A rotina perfeita|O que fazer em cada horário do dia, da semana e do mês|rotina agenda diario semanal horario quando fazer checklist todo dia 18h meia-noite
Cinco minutos bem usados valem mais que horas de tela aberta. A página **Agenda** do QG marca tudo isso sozinha.
## Todo dia
| Hora | O que virou | Faça |
| 0h | Passe, quests diárias e o voto | Resgate o [[passe]] em cada conta e vote |
| 18h | Tipo do dia, Prey, chefes e Torre | Troque de área, use a cartela grátis, escolha o chefe |
| 19h | Guerra de Guilds | Nada, se a equipe já está salva |
| Antes de dormir | | Poções, revives e as três automações ligadas |
## Toda semana
| Dia | O que |
| Segunda | [[raid]] às 20h, com inscrição até as 16h |
| Quarta | [[showdown]] às 21h, com inscrição até as 20h |
| Sábado, 23h59 | Fecha o Top Catch, a Torre e o PvP |
| Domingo | Começa tudo de novo. Bom dia para o Safari |
## Todo mês
| Dia | O que |
| 1 | Pagam os placares do mês, e abre o Amador |
| 15 | Lutas do Amador |
| 16 | Abre o Mundial |
| Último | Lutas do Mundial |
## A ordem das 18h
1. Veja o tipo novo. Se for o do seu pokemon, suba de área.
2. Gire a cartela **depois** de escolher a área, para tentar a espécie dela.
3. Veja que chefe está com o prêmio que você quer.
4. Torre, se tiver token sobrando.

@@ jornada|7|A jornada por nível|O que abre, o que muda e onde pôr a energia em cada fase|nivel abre quando desbloqueia fase progresso jornada plano 50 100 150 200 500 1000
## O que cada nível abre
| Nível | Abre |
| 10 | Chat, amigos e Passe de Batalha |
| 100 | Showdown e Campeonato Amador |
| 150 | Outland, PvP Ranqueado e Ginásios |
| 200 | Johto |
| 300 | Chefes de Kanto e Campeonato Mundial |
| 500 | Hoenn |
| 650 | Chefes de Johto |
| 1.000 | Sinnoh |
| 3.100 | Chefes de Hoenn |
| 5.000 | Unova e o Fragmento de Ovo Shiny |
| 10.000 | Kalos |
## Do 1 ao 40: aprender
Uma área de cada vez, sempre com vantagem de tipo. Todo o ouro vai para poção. Guarde duas [[pedras|pedras]] de evolução.
## Do 40 ao 100: crescer
Evolua. Monte os outros quatro lugares da equipe com tipos que cobrem a fraqueza do primeiro. Comece a guardar quem tem nota acima de 3,5.
## Do 100 ao 150: preparar
Junte poção para a Outland. Entre numa guild que pague bônus. Entre no Showdown: é de graça.
## Do 150 ao 500: juntar
Este é o trecho em que o tempo vira gema. Divida as horas: [[outland]] para tokens e fragmentos, área de XP no dia do seu tipo. Registre time nos [[ginasios]].
## Do 500 em diante: escolher
Cada conta pode ter um papel. Uma sobe de nível, outra junta pedras, outra captura. O QG calcula separado para cada uma.

@@ area|7|Como escolher a área|A conta que o QG faz por trás de cada conselho|area melhor onde caçar xp hora ouro rendimento escolher farm poção
Não existe a melhor área. Existe a melhor **para o que você quer agora**.
## As três contas
= XP por hora = derrotas por hora × XP de cada uma × seus boosts
= ouro por hora = ouro das derrotas − poções − bolas − revives
= gemas por hora = soma de cada item × chance × preço de venda
## O teto das derrotas
Existe um limite perto de **1.100 derrotas por hora**, porque andar até o próximo leva tempo. Quando o seu pokemon já derruba com um golpe, ficar mais forte ali não rende mais nada. É hora de subir de área ou pegar uma [[bicicleta]].
## Sinais de que a área é forte demais
- Mais de uma poção por derrota.
- O Voltar à hunt parou sozinho.
- O XP por hora real está abaixo de 70% do previsto.
## Sinais de que é fraca demais
- Derruba com um golpe e a vida nunca baixa de 80%.
- O XP da hora sobe menos de 1% do nível.
>> Mudou alguma coisa? Dê **10 minutos** antes de julgar. Número de um minuto engana, principalmente ouro.

@@ erros|7|Os dez erros que custam caro|O que não se desfaz, e como evitar cada um|erro cuidado perder nunca evitar arrependimento golpe irreversivel
1. **Vender tudo sem a Auto Coleção ligada.** Lá se vai o P4.
2. **Reduzir o nível** de um pokemon. Não volta.
3. **Sacrificar** sem olhar a nota da forma final.
4. **Entrar no chefe com menos de cinco** no nível dele. Cada um que falta triplica o dano.
5. **Aplicar o Z-Move antes de evoluir.** Ele segue junto, mas o tipo escolhido pode perder a força na forma nova.
6. **Resgatar o altar de 50 em 50** pontos. Perde mais da metade do tempo.
7. **Esquecer o Passe um dia.** Volta ao começo.
8. **Comprar pedra para revender.** Ela fica presa.
9. **Mandar ouro entre contas.** Queima 15%.
10. **Negociar fora do jogo.** Não tem volta e dá banimento.
## Antes de um botão que assusta
Pare e pergunte ao Lordelas. Se aqui diz que **não se desfaz**, espere até amanhã. Nada no jogo obriga a decidir na hora.

@@ quatro|7|Jogar com quatro contas|O que soma de verdade e o que só dá trabalho|quatro contas 4 multi papel dividir estrategia juntas poção
Quatro é o máximo por pessoa, e é o que o QG acompanha. Veja antes [[contas]], sobre vincular.
## O que se multiplica por quatro
- O Passe, o voto, as quests e a Prey grátis.
- Os lugares do mercado: 80 anúncios e 40 pokemon.
- A entrada diária na Torre.
- As chances de drop: quatro contas juntam quatro vezes mais token.
## O que não se multiplica
- O vínculo do Discord é de uma conta só.
- Ouro enviado entre elas perde 15%.
- O PvP entre elas não vale ponto.
## O que faz a equipe ganhar mais
- **Nenhuma parada.** Cuide das quatro na mesma visita, começando pela que perde mais por hora.
- **Todas numa guild grande**, com mais de 15 pessoas. Até a reserva ganha. Veja [[guild]].
- **Uma paga a poção da outra** só quando faltar, porque o envio queima 15%.
Dividir papéis não junta mais gemas: uma conta não ajuda a outra a caçar. Com todas abaixo do nível 150, o melhor é as quatro subirem juntas.
## Cada conta é uma conta
No QG, as automações e avisos ligam separados, um por conta ou nas quatro de uma vez, em **Automações**.

@@ segredos|7|Coisas que quase ninguém conta|Detalhes pequenos que somam no fim do mês|segredo dica truque curiosidade escondido
- A **recarga corre enquanto o pokemon anda**. Em área espalhada, golpe forte e lento é o melhor.
- O desconto da velocidade para em **7%**. Não troque força por velocidade.
- A **Investida** é física. Dois pokemon iguais em tudo, o de Ataque maior rende mais entre os golpes.
- Um pokemon com nota 3,4 pode passar de 3,5 só por **evoluir**.
- O **Safari congela** o XP Boost. Dá para entrar com ele ligado sem perder.
- A Torre **não tira XP** quando você cai. É o lugar certo para testar.
- O bônus do altar compensa mais quando você **espera** os 1.000 pontos.
- No dia do tipo do seu pokemon, ele recebe **um quarto** do dano. Áreas proibidas viram passeio.
- A nota do balcão ignora o **nível**. Treinar para vender ao NPC é tempo perdido.
- Um **Z-Move no inicial** troca o golpe de graça pelo de força cheia.
- O estoque de fragmentos do servidor zera à **meia-noite**. As primeiras horas do dia têm estoque cheio.
- Pokemon do **Safari** nasce com o dobro do nível, e por isso muitos já saem prontos para vender.
- No mercado, com **+** antes do nome a busca traz a família inteira.
- Quem compra **fragmento** quer fechar 10. Lotes de 10 vendem mais rápido.`).split(/\r?\n/)){if(l.startsWith('@@ ')){const[id,v,tit,sub,ch]=l.slice(3).split('|');CAPS.push({id:id.trim(),v:+v,tit,sub,ch:ch||'',sec:[{t:'',l:[]}]})}else if(CAPS.length){const c=CAPS[CAPS.length-1];if(l.startsWith('## '))c.sec.push({t:l.slice(3),l:[]});else if(l.trim())c.sec[c.sec.length-1].l.push(l)}}
for(const c of CAPS){c.sec=c.sec.filter(s=>s.t||s.l.length);c.letras=c.sec.reduce((n,s)=>n+s.l.join(' ').length,0)}
CAPS.sort((a,b)=>a.v-b.v);const CAP=new Map(CAPS.map(c=>[c.id,c])),doVol=v=>CAPS.filter(c=>c.v===v);
const chaveC=c=>'w:'+c.id,leu=c=>!!(D.lidos||{})[chaveC(c)];
const titCap=id=>CAP.get(id)?.tit||id;
const elo=(k,t,cl='')=>`<button class="elo ${cl}" data-a="wiki" data-v="${e(k)}">${t}</button>`;
const eloEsp=x=>elo('p:'+x.id,e(x.nome));
function miudo(s){return e(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[\[(.+?)\]\]/g,(_,x)=>{const[a,b]=x.split('|');if(a.startsWith('p:')){const y=acha(a.slice(2));return y?elo('p:'+y.id,b||e(y.nome)):b||a.slice(2)}if(a.startsWith('i:'))return elo('i:'+a.slice(2),b||a.slice(2));return CAP.has(a)?elo('c:'+a,b||titCap(a).toLowerCase()):b||a})}
// no celular, tabela com muito texto vira uma lista: cada linha com o nome em cima e os dados com a sua etiqueta
const nuT=x=>String(x).replace(/<[^>]+>/g,''),tabela=(cab,l)=>{const n=l[0]?.length||0;let soma=0;for(let j=0;j<n;j++)soma+=Math.max(...(cab?nuT(cab[j]||''):'').split(' ').map(p=>p.length),...l.map(r=>nuT(r[j]??'').length));const pilha=n>=3&&soma>24;return`<div class="rol"><table class="tw${pilha?' tpilha':''}">${cab?`<thead><tr>${cab.map(x=>`<th>${x}</th>`).join('')}</tr></thead>`:''}<tbody>${l.map(r=>`<tr>${r.map((x,j)=>`<td${pilha&&cab&&j&&cab[j]?` data-l="${e(nuT(cab[j]))}"`:''}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`};
function corpo(ls){let h='',i=0;const pega=f=>{const r=[];while(i<ls.length&&f(ls[i]))r.push(ls[i++]);return r};
 while(i<ls.length){const l=ls[i];
  if(l[0]==='|'){const r=pega(x=>x[0]==='|').map(x=>x.replace(/^\||\|\s*$/g,'').split(/\|(?![^[]*\]\])/).map(y=>miudo(y.trim())));const c=r.shift();h+=tabela(c.some(Boolean)?c:null,r)}
  else if(l.startsWith('- '))h+=`<ul>${pega(x=>x.startsWith('- ')).map(x=>`<li>${miudo(x.slice(2))}</li>`).join('')}</ul>`;
  else if(/^\d+\. /.test(l))h+=`<ol>${pega(x=>/^\d+\. /.test(x)).map(x=>`<li>${miudo(x.replace(/^\d+\. /,''))}</li>`).join('')}</ol>`;
  else if(l.startsWith('= ')){h+=`<div class="conta">${miudo(l.slice(2))}</div>`;i++}
  else if(l.startsWith('>> ')){h+=`<div class="dica"><b>Lordelas diz</b><span>${miudo(l.slice(3))}</span></div>`;i++}
  else if(l.startsWith('!! ')){h+=`<div class="dica cuida"><b>Cuidado</b><span>${miudo(l.slice(3))}</span></div>`;i++}
  else if(/^\{\{\w+\}\}$/.test(l.trim())){h+=PECA[l.trim().slice(2,-2)]?.()||'';i++}
  else{const p=l.split(/(\{\{\w+\}\})/);h+=p.map(x=>/^\{\{/.test(x)?PECA[x.slice(2,-2)]?.()||'':x.trim()?`<p>${miudo(x.trim())}</p>`:'').join('');i++}}
 return h}

// ---------- quadros que fazem conta dentro do texto ----------
let tipoVe=1,nvVe=null;const umEm=p=>p>=1?'sempre':'1 em '+br(Math.round(1/p));
const BOSS=[['Kanto',300,'Articuno, Moltres e Zapdos'],['Johto',650,'Suicune, Entei e Raikou'],['Hoenn',3100,'Groudon, Kyogre e Rayquaza'],['Sinnoh',9750,'Dialga, Palkia e Giratina'],['Unova',22700,'Reshiram, Zekrom e Kyurem'],['Kalos',44050,'Xerneas, Yveltal e Zygarde'],['Alola',75900,'Solgaleo, Lunala e Necrozma'],['Galar',120350,'Zacian, Zamazenta e Eternatus'],['Paldea',179500,'Okidogi, Munkidori e Fezandipiti']];
const CASAS=[['Comum','25%','74,5%'],['Incomum','40%','20%'],['Rara','75%','5%'],['Mítica','100%','0,5%'],['Lendária','100%, com 2 postos','0,005%']],BIKES=[['Comum','+100%','50%','+15%','74,5%'],['Incomum','+120%','45%','+25%','20%'],['Rara','+160%','38%','+50%','5%'],['Mítica','+200%','33%','+75%','0,5%'],['Lendária','+250%','29%','+100%','0,005%']];
const nvDono=()=>D.nivelTreinador||1;
const PECA={
 curva(){const n=nvVe??nvDono(),l=[50,100,200,500,1000,2000,5000];return tabela(['Nível','XP para chegar nele','XP só do próximo'],[...new Set([...l,n])].sort((a,b)=>a-b).map(x=>[x===n?`<b>${br(x)}, o seu</b>`:br(x),mil(Math.round(xpTotal(x))),mil(Math.round(xpNivel(x)))]))},
 qualidade:()=>tabela(['Qualidade','Chance','Como ler'],[['0,8 a 1,0','10%','fraco'],['1,0 a 1,1','34%','o mais comum'],['1,1 a 1,2','20%','bom'],['1,2 a 1,5','30%','muito bom'],['1,5 a 1,6','5%','excelente'],['1,7 a 1,8','0,96%','raríssimo']]),
 potencia:()=>tabela(['Potência','Chance','Comum','Shiny','Lendário','Lendário shiny'],[['P1','74,5%',1,3,4,12],['P2','20%',1.05,3.15,4.2,12.6],['P3','5%',1.1,3.3,4.4,13.2],['P4','0,5%',1.25,3.75,5,15],['P5','0,005%',2,6,8,24]].map(r=>r.map((x,i)=>i>1?'×'+br(x,2):x))),
 topcatch:()=>tabela(['Espécies na semana','Ganha na hora'],[['10','XP do treinador por 30 min'],['25','XP do pokemon por 30 min'],['50','os dois por 1 h'],['100','Shiny Boost por 30 min'],['150','os três por 30 min'],['200','os três por 1 h'],['300','os três por 2 h'],['400','Shiny Boost por 12 h'],['600','1.000 Beast Ball e Shiny Boost por 24 h']]),
 pedras:()=>tabela(['Tipo','Pedra','Preço no mercado'],TIPOS.map((t,i)=>[fita(i),elo('i:'+PEDRA[t],PEDRA[t]),PR.itens[PEDRA[t]]?.ouro?mil(PR.itens[PEDRA[t]].ouro.p)+' de ouro':''])),
 tipos(){const a=tipoVe,g=(f)=>TIPOS.map((_,i)=>i).filter(f).map(fita).join('')||'<span class="peq">nenhum</span>';return`<div class="fitas">${TIPOS.map((t,i)=>`<button class="fita${i===a?' on':''}" data-a="wtipo" data-v="${i}" style="--a:${CORT[i]};--t:${LUZT[i]}">${t}</button>`).join('')}</div><div class="quad"><div><b>${TIPOS[a]} bate forte em</b><div class="fitas">${g(i=>um(a,i)===2)}</div></div><div><b>Bate fraco em</b><div class="fitas">${g(i=>um(a,i)<1&&um(a,i)>0)}</div></div><div><b>Não faz nada em</b><div class="fitas">${g(i=>um(a,i)===0)}</div></div><div><b>Apanha forte de</b><div class="fitas">${g(i=>um(i,a)===2)}</div></div></div>`},
 bolas:()=>tabela(['Bola','Ouro','Primeiro de três','Do meio ou primeiro de dois','Último ou sozinho'],BOLAS.map((b,i)=>[b[0],b[2]||'só diamante',...[20,40,100].map(t=>br(chance({teto:t},i)*100,2)+'%')])),
 custobola:()=>tabela(['Bola','Bolas por captura','Ouro por captura'],BOLAS.slice(0,4).map((b,i)=>{const n=1/chance({teto:100},i);return[b[0],br(Math.round(n)),br(Math.round(n*b[2]))]}))+'<p class="peq">Conta para a última forma da família, sem nenhum bônus.</p>',
 outlands:()=>tabela(['Outland','Nível','Chance','Boss Token','Cada fragmento'],MULT.map(([n,m],i)=>[i+1,br(n),'×'+br(m,2),umEm(m/1e4),umEm(m/25e4)])),
 casas:()=>tabela(['Casa','XP para quem está no posto','Chance ao fabricar'],CASAS),
 bicicletas:()=>tabela(['Bicicleta','Velocidade na caça','Tempo andando','Na cidade','Chance ao fabricar'],BIKES),
 bosses:()=>tabela(['Região','Nível','Peça de TM','Fragmento de Mega','Mega Shiny','Os três'],BOSS.map(([r,n,t],i)=>[elo('r:'+r,r),br(n),br(.5*(i+1),1)+'%',br(.65*(i+1),2)+'%',br(.5*(i+1),1)+'%',t])),
 taxas:()=>tabela(['Venda','Taxa'],[['Qualquer coisa em ouro','15%'],['Item em gemas','15%'],['Pokemon em gemas, até 500','13%'],['Pokemon em gemas, de 500 a 5.000','10%'],['Pokemon em gemas, acima de 5.000','7,5%']])};

// ---------- itens que valem uma página ----------
const ITENS={'Boss Token':['moeda','Entrada dos chefes, do Raid e da Torre',['boss','torre','raid','outland'],'Cai na Outland, 1 em 10.000 derrotas na primeira. Também vem do dia 30 do Passe e das quests de PvP, mas o de quest não se vende.'],
'Key Fragment':['casa','Fragmento de Chave: 10 fazem uma casa',['casa','outland'],'Cai na Outland, 1 em 250.000 na primeira.'],'Bicycle Fragment':['bola','Fragmento de Bicicleta: 10 fazem uma bicicleta',['bicicleta','outland'],'Cai na Outland, 1 em 250.000 na primeira.'],
'Shiny Stone Fragment':['pedra','Fragmento de Shiny Stone: 10 fazem a pedra que evolui um shiny',['shiny','outland'],'Cai só na Outland, 1 em 250.000 na primeira.'],'Sacrifice Bone':['pena','Osso do Sacrifício: 10 pontos no altar',['sacrificio','outland'],'Cai na Outland, 1 em 250.000 na primeira.'],
'Mega Stone Fragment':['pedra','Fragmento de Mega Stone: 10 fazem a pedra que você escolher',['mega','boss'],'Do chefe que está com as Megas no dia, 0,65% em Kanto e mais a cada região. Também da Torre.'],'Mega Shiny Stone Fragment':['pedra','Fragmento de Mega Shiny Stone: para mega de pokemon shiny',['mega','boss'],'Do mesmo chefe, 0,5% em Kanto e mais a cada região.'],
'TM Disk Piece':['espada','Fragmento de Z-Move: 10 fazem um golpe de força 2.800',['zmove','boss'],'Do chefe que está com o TM no dia, 0,5% em Kanto, e da Torre.'],'AoE TM Disk Piece':['espada','Peça de TM AoE: 10 fazem todos os golpes acertarem em volta',['zmove','boss'],'Do chefe que está com o TM no dia, 0,5% em Kanto, e da Torre.'],
'Mystic Ticket':['taca','Abre a Arena Mística, com um lendário',['mistico'],'Do chefe com os tickets no dia. É a queda mais rara do jogo.'],'Safari Ticket':['mapa','60 minutos no Safari',['safari'],'Do chefe com os tickets no dia, 0,5% em Kanto, e da Torre.'],
'Shiny Egg Fragment':['bola','Fragmento de Ovo Shiny: 10 fazem um shiny garantido',['ovoshiny'],'De Unova para cima, ou 1 shiny no altar.'],
'Small Potion':['pena','Poção mais barata, 50 de ouro',['desmaiar'],'No Market, com o NPC.'],'Great Potion':['pena','Poção de 150 de ouro',['desmaiar'],'No Market, com o NPC.'],'Ultra Potion':['pena','Poção de 400 de ouro',['desmaiar'],'No Market, com o NPC.'],'Hyper Potion':['pena','Poção de 800 de ouro',['desmaiar'],'No Market, com o NPC.'],'Ultimate Potion':['pena','A poção mais forte do balcão, 1.500 de ouro',['desmaiar'],'No Market, com o NPC.'],
'Revive':['pena','Levanta com 10% da vida, 600 de ouro',['desmaiar'],'No Market, com o NPC.'],'Max Revive':['pena','Levanta com a vida cheia, 2.500 de ouro',['desmaiar'],'No Market, com o NPC.'],
'Poke Ball':['bola','A bola mais barata, 5 de ouro',['captura'],'No Market, com o NPC.'],'Great Ball':['bola','Vale 2 Poke Balls, 20 de ouro',['captura'],'No Market, com o NPC.'],'Super Ball':['bola','Vale 3 Poke Balls, 50 de ouro',['captura'],'No Market, com o NPC.'],'Ultra Ball':['bola','A melhor bola de ouro, 130',['captura'],'No Market, com o NPC.'],'Beast Ball':['bola','A melhor bola do jogo, 8 vezes a Poke Ball',['captura','mistico'],'Com diamantes, no Passe ou nas quests de PvP.'],
'Mystery Egg P2':['bola','Ovo com potência 2, 20 milhões, 6 horas',['ovos'],'No Market, com o NPC.'],'Mystery Egg P3':['bola','Ovo com potência 3, 120 milhões, 12 horas',['ovos'],'No Market, com o NPC.'],'Mystery Egg P4':['bola','Ovo com potência 4, 250 milhões, 24 horas',['ovos'],'No Market, com o NPC.'],
'Absorb Bulb':['pena','Corta 25% do tempo de um ovo, 3 diamantes',['ovos'],'Na Loja de diamantes.'],'Escape Rope':['pena','Sai da luta na hora, 1 diamante',['desmaiar'],'Na Loja de diamantes.'],'Exp. Share':['casa','Quem segura ganha 5% do XP',['casa'],'Na Loja de diamantes.']};
OUTRAS.forEach(p=>{const ts=TIPOS.map((t,i)=>PEDRA[t]===p?i:-1).filter(i=>i>=0);ITENS[p]=['pedra',`Pedra do tipo ${ts.map(i=>TIPOS[i]).join(' e ')}: evolui, refina e vende`,['pedras','evolucao','stats'],'Cai de todo selvagem desse tipo.',ts]});
const DICIO=()=>[...GUIA.palavras.map(x=>x[0]==='Boss Token'?[x[0],'Ficha que paga a entrada dos chefes, do Raid e da Torre Eterna. Também vende por gemas.']:x),['IV','Seis números de 1 a 32, sorteados na captura. Quanto maior, mais forte.'],['Qualidade','De 0,8 a 1,8. Multiplica tudo no pokemon e não muda nunca.'],['Potência','De P1 a P5. O sorteio mais raro da captura.'],['Refino','Gastar pedras para subir a base de um atributo.'],['Depot','O depósito sem limite. O botão de vender tudo leva o que está lá.'],['Coleção','O cofre. Nada sai dela sem você escolher.'],['Sacrifício','O altar que troca pokemon de nota 3,5 ou mais por XP.'],['PR','Os pontos do PvP Ranqueado.'],['GP','Os pontos da guerra de guilds.'],['AoE','Golpe em área: acerta vários de uma vez.'],['Golpe do próprio tipo','Bate 1,5 vez mais. Alguns chamam de STAB.'],['Onda','O grupo de selvagens que aparece junto na área.']];

// ---------- a busca ----------
// 1. trie compactada (Patricia) com todas as palavras: acha começos de palavra e perdoa letra trocada
// 2. pontuação BM25: palavra rara no livro vale mais, e título vale mais que texto
// 3. sentido: cada palavra ganha um vetor aprendido com as vizinhas dela nos textos daqui, sem internet
// 4. padrões de pergunta: quando dá para responder direto, a resposta vem pronta em cima
const PARA=new Set('a o as os um uma uns umas de do da dos das no na nos nas em e ou que qual quais como para pra por com sem se eu me meu minha meus ele ela isso este esta esse essa aqui ali la ai mais muito ser sao foi tem ter ja nao sim quando onde quem cada ao aos pelo pela so sua seu suas seus voce'.split(' '));
const IGUAIS=['capturar captura pegar pego bola pokebola catch','ouro dinheiro coin coins grana','vender venda anunciar anuncio rmt mercado feira','area hunt cacar caca farmar farm lugar spot','nivel level lvl upar subir','vida hp saude','desmaiar cair morrer morte morreu caiu','boss chefe chefao','token ficha','pedra stone pedras','golpe ataque move skill habilidade','fraqueza fraco counter vantagem','gratis graca gratuito','guild cla gangue','gema gemas orbe','prey cartela','torre andar andares','nota qualidade','evoluir evolucao evolui evolve','ovo egg chocar chocadeira','bicicleta bike','mega megaevolucao','lendario legendario mitico','comecar inicio iniciante novato','tipo elemento','saque sacar retirar','bonus boost','aoe disco','zmove z-move','dano damage','recarga cooldown','refino refinar','sacrificio altar sacrificar','passe battlepass','live twitch kick streamer','torneio campeonato','raro shiny brilhante'].map(l=>l.split(' '));
function raiz(w){if(w.length<4||/\d/.test(w))return w;let r=w.replace(/coes$/,'cao').replace(/oes$/,'ao').replace(/ais$/,'al').replace(/eis$/,'el').replace(/ns$/,'m').replace(/([^s])s$/,'$1');const s=r.replace(/(amento|imento|ando|endo|indo|aram|eram|iram|acao|icao|cao|ada|ado|ida|ido|ava|ar|er|ir|ou|ei|am|em|ao|a|e|o|i)$/,'');return s.length>=3?s:r}
const palavras=s=>sem(s).replace(/z-move/g,'zmove').split(/[^a-z0-9]+/).filter(w=>w&&(w.length>1||/\d/.test(w))&&!PARA.has(w));
class Trie{constructor(){this.r={k:'',f:new Map(),v:null}}
 poe(w,v){let n=this.r,s=w;for(;;){if(!s){(n.v??=new Set()).add(v);return}const c=s[0],f=n.f.get(c);if(!f){n.f.set(c,{k:s,f:new Map(),v:new Set([v])});return}let i=0;while(i<f.k.length&&i<s.length&&f.k[i]===s[i])i++;if(i<f.k.length){const m={k:f.k.slice(0,i),f:new Map(),v:null};f.k=f.k.slice(i);m.f.set(f.k[0],f);n.f.set(c,m);n=m}else n=f;s=s.slice(i)}}
 comeca(p,max=40){let n=this.r,s=p,at='';while(s){const f=n.f.get(s[0]);if(!f)return[];let i=0;while(i<f.k.length&&i<s.length&&f.k[i]===s[i])i++;if(i<s.length&&i<f.k.length)return[];at+=f.k;n=f;s=s.slice(i)}const l=[];(function v(n,w){if(l.length>=max)return;if(n.v)l.push([w,n.v]);for(const f of n.f.values())v(f,w+f.k)})(n,at);return l}
 parecida(q,max){const l=[],N=q.length;(function v(n,w,a,b){for(const f of n.f.values()){let x=a,y=b,u=w,morto=false;for(const c of f.k){const z=[y?y[0]+1:1];z[0]=x[0]+1;for(let i=1;i<=N;i++){z[i]=Math.min(x[i]+1,z[i-1]+1,x[i-1]+(q[i-1]===c?0:1));if(y&&i>1&&q[i-1]===u[u.length-1]&&q[i-2]===c)z[i]=Math.min(z[i],y[i-2]+1)}u+=c;y=x;x=z;if(Math.min(...x)>max){morto=true;break}}if(morto)continue;if(f.v&&x[N]<=max)l.push([u,f.v,x[N]]);v(f,u,x,y)}})(this.r,'',[...Array(N+1).keys()],null);return l.sort((a,b)=>a[2]-b[2]||a[0].length-b[0].length)}}
let IDX=null;
function montar(){const docs=[],trie=new Trie(),nomes=new Trie(),post=new Map(),DIM=48;
 const poe=(d,campos)=>{const i=docs.length,c=new Map();let n=0;for(const[t,p]of campos)for(const w of palavras(t)){const r=raiz(w);c.set(r,(c.get(r)||0)+p);n+=Math.min(p,1);trie.poe(w,r)}d.n=n;docs.push(d);for(const[r,f]of c){let l=post.get(r);if(!l)post.set(r,l=[]);l.push([i,f])}};
 for(const c of CAPS)c.sec.forEach((s,i)=>{const lp=l=>l.map(y=>{y=y.replace(/^(?:\d+\.|[-=>!]+)\s*/,'').replace(/\[\[(?:\w:)?([^\]|]*\|)?(.*?)\]\]/g,'$2').replace(/\{\{.*?\}\}|\*\*/g,'').replace(/\|/g,' ').trim();return y&&!/[.!?:]$/.test(y)?y+'.':y}).filter(Boolean).join(' '),t=lp(s.l),tx=lp(s.l.filter(y=>y[0]!=='|'&&y[0]!=='='))||c.sub;poe({k:'c:'+c.id,s:i,c,tx,g:'c',tit:s.t?`${c.tit}: ${s.t}`:c.tit},[[c.tit,i?2.2:5],[c.sub,i?.6:2],[c.ch,i?1:3],[s.t,4],[t,1]])});
 for(const[t,x]of DICIO())poe({k:'d:'+t,g:'d',tit:t,tx:x},[[t,5],[x,1]]);
 for(const n in ITENS)poe({k:'i:'+n,g:'i',tit:n,tx:ITENS[n][1]},[[n,5],[ITENS[n][1],2],[ITENS[n][3],.7],['item',.6]]);
 TIPOS.forEach((t,i)=>poe({k:'t:'+i,g:'t',tit:'Tipo '+t,tx:`Contra quem é forte e fraco, pedra, melhores pokemon e áreas do tipo ${t}.`},[[t,5],['tipo vantagem fraqueza forte fraco',2]]));
 REGIOES.forEach(([r,n])=>poe({k:'r:'+r,g:'r',tit:r,tx:`Abre no nível ${br(n)}. Áreas, chefes e pokemon.`},[[r,5],['regiao area mapa boss',1.5]]));
 for(const x of ESP){poe({k:'p:'+x.id,g:'p',tit:x.nome,tx:x.t.map(t=>TIPOS[t]).join(' e '),x},[[x.nome,6],[x.t.map(t=>TIPOS[t]).join(' '),.8],['pokemon',.3]]);for(const w of x.chave.split(/[^a-z0-9]+/))if(w.length>3)nomes.poe(w,x.id)}
 T.forEach((a,i)=>poe({k:'a:'+i,g:'a',tit:a.nome,tx:`${a.reg}, nível ${br(a.nv)}, ${a.tipos}`},[[a.nome,3],[a.reg,.8],[a.tipos,.6],['area',.6]]));
 const gs=new Map();GOLPES.forEach(g=>{if(!gs.has(g.nome))gs.set(g.nome,g)});for(const g of gs.values())poe({k:'g:'+g.nome,g:'g',tit:g.nome,tx:`Golpe ${TIPOS[g.t]}, força ${g.p}`},[[g.nome,5],[TIPOS[g.t]+' golpe',.6]]);
 // vetores de sentido: cada palavra soma a assinatura sorteada das vizinhas
 const sinal=w=>{let h=2166136261;for(const c of w)h=Math.imul(h^c.charCodeAt(0),16777619);const s=[];for(let i=0;i<6;i++){h=Math.imul(h^h>>>13,1540483477)>>>0;s.push([h%DIM,h>>>9&1?1:-1])}return s},vet=new Map(),sg=new Map(),pega=w=>{let v=vet.get(w);if(!v)vet.set(w,v=new Float32Array(DIM));return v},ass=w=>{let s=sg.get(w);if(!s)sg.set(w,s=sinal(w));return s};
 const df=w=>post.get(w)?.length||1,ND=docs.length,une=v=>{let n=0;for(const x of v)n+=x*x;n=Math.sqrt(n)||1;for(let i=0;i<v.length;i++)v[i]/=n;return v};
 const txt=docs.filter(d=>d.g==='c'||d.g==='d').map(d=>[d,palavras(d.tit+' '+(d.c?.ch||'')+' '+d.tx).map(raiz)]);
 for(const[,ws]of txt)ws.forEach((w,i)=>{const v=pega(w);for(let j=Math.max(0,i-5);j<Math.min(ws.length,i+6);j++)if(j!==i){const p=Math.log(ND/df(ws[j]))/(1+Math.abs(i-j)*.3);for(const[d,s]of ass(ws[j]))v[d]+=s*p}});
 for(const g of IGUAIS){const r=g.map(raiz).filter(w=>vet.has(w));if(r.length>1){const m=new Float32Array(DIM);for(const w of r){const v=une(vet.get(w).slice());for(let i=0;i<DIM;i++)m[i]+=v[i]}for(const w of r){const v=une(vet.get(w));for(let i=0;i<DIM;i++)v[i]+=m[i]/r.length}}}
 for(const v of vet.values())une(v);for(const[d,ws]of txt){const v=new Float32Array(DIM);for(const w of ws){const u=vet.get(w),p=Math.log(ND/df(w));for(let i=0;i<DIM;i++)v[i]+=u[i]*p}d.v=une(v)}
 const sin=new Map();for(const g of IGUAIS){const r=[...new Set(g.map(raiz))];for(const w of r)sin.set(w,[...(sin.get(w)||[]),...r.filter(x=>x!==w)])}
 IDX={docs,trie,nomes,post,vet,sin,DIM,une,med:docs.reduce((s,d)=>s+d.n,0)/docs.length};return IDX}
const indice=()=>IDX||montar();
const cos=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i]*b[i];return s};
// cada palavra da pergunta vira uma ou mais raízes com peso: a própria, começos, parecidas e irmãs
function termos(q){const I=indice(),ws=palavras(q),out=new Map(),corr=[];const poe=(r,p)=>{if(I.post.has(r)&&(out.get(r)||0)<p)out.set(r,p)};
 ws.forEach((w,i)=>{const r=raiz(w);let tem=I.post.has(r);if(tem)poe(r,1);if(w.length>1&&(!tem||i===ws.length-1)){const c=I.trie.comeca(w,30);for(const[,v]of c)for(const x of v)poe(x,tem?.35:.8);if(c.length)tem=true}
  if(!tem&&w.length>3){const p=I.trie.parecida(w,w.length>6?2:1).slice(0,4);for(const[u,v,d]of p)for(const x of v)poe(x,.75-.15*d);if(p[0])corr.push([w,p[0][0]])}
  for(const s of I.sin.get(r)||[])poe(s,.45)});return{t:out,corr,ws}}
function procura(q,max=14){const I=indice(),{t,corr,ws}=termos(q),N=I.docs.length,pt=new Float64Array(N),quais=new Uint8Array(N);
 for(const[r,p]of t){const l=I.post.get(r),idf=Math.log(1+(N-l.length+.5)/(l.length+.5));for(const[d,f]of l){pt[d]+=p*idf*f*2.2/(f+1.2*(.25+.75*I.docs[d].n/I.med));if(p>=.6)quais[d]++}}
 const v=new Float32Array(I.DIM);for(const[r,p]of t){const u=I.vet.get(r);if(u)for(let i=0;i<I.DIM;i++)v[i]+=u[i]*p}I.une(v);const q0=sem(q).trim();let l=[];
 for(let d=0;d<N;d++)if(pt[d]){const x=I.docs[d];let s=pt[d]*(1+.25*Math.max(0,quais[d]-1));if(x.v)s*=1+.45*Math.max(0,cos(v,x.v));const ti=sem(x.tit);if(ti===q0)s*=3;else if(q0.length>2&&ti.startsWith(q0))s*=1.6;if(x.g==='c'&&!x.s)s*=1.15;l.push([s,x])}
 l.sort((a,b)=>b[0]-a[0]);const por={},r=[];for(const[s,x]of l){if(s<l[0][0]*.12)break;const k=x.g==='c'?x.k:x.g;por[k]=(por[k]||0)+1;if(por[k]>(x.g==='c'?2:5))continue;r.push(x);if(r.length>=max)break}return{r,corr,t,ws}}
const parecidos=(c,n=3)=>{const I=indice(),m=I.docs.filter(d=>d.c===c),v=new Float32Array(I.DIM);for(const d of m)for(let i=0;i<I.DIM;i++)v[i]+=d.v[i];I.une(v);const b=new Map();for(const d of I.docs)if(d.c&&d.c!==c&&d.v){const s=cos(v,d.v);if(s>(b.get(d.c)||-1))b.set(d.c,s)}return[...b].sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0])};
// pedaço do texto em volta das palavras achadas, com elas marcadas
function trecho(tx,t){const ps=String(tx).replace(/\s+/g,' ').trim().split(/(?<=[.!?:])\s/);let m=0,i0=0;ps.forEach((p,i)=>{const s=palavras(p).reduce((a,w)=>a+(t.get(raiz(w))||0),0);if(s>m){m=s;i0=i}});let s=ps.slice(i0,i0+2).join(' ').replace(/:$/,'.');if(s.length>190)s=s.slice(0,187).replace(/\s\S*$/,'')+'...';return grifa(s,t)}
const bate=(w,t)=>(t.get(raiz(sem(w)))||0)>=.6&&!PARA.has(sem(w)),grifa=(s,t)=>e(s).replace(/&#?\w+;|[\p{L}\d-]+/gu,w=>w[0]!=='&'&&bate(w,t)?`<mark>${w}</mark>`:w);

// quem é citado na pergunta: pokemon pelo nome, mesmo com uma letra errada
function citados(q){const s=' '+sem(q).replace(/[^a-z0-9.' -]+/g,' ')+' ',l=[];let r=s;for(const x of[...ESP].sort((a,b)=>b.chave.length-a.chave.length)){const i=r.indexOf(' '+x.chave+' ');if(i>=0){l.push([s.indexOf(' '+x.chave+' '),x]);r=r.slice(0,i)+' '+r.slice(i+x.chave.length+1)}if(l.length>2)break}
 if(!l.length){const I=indice();for(const w of palavras(q))if(w.length>4&&!I.post.has(raiz(w))){const p=I.nomes.parecida(w,w.length>7?2:1)[0];if(p)l.push([0,DE.get([...p[1]][0])])}}return l.sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
const itemCitado=q=>{const s=sem(q);return Object.keys(ITENS).sort((a,b)=>b.length-a.length).find(n=>s.includes(sem(n)))};
const resp=(t,h,...b)=>({t,h,b});
const fortesContra=x=>TIPOS.map((_,i)=>[i,efeito(i,x.t)]).filter(y=>y[1]>1).sort((a,b)=>b[1]-a[1]);
// perguntas que têm resposta exata
function responde(q){const s=sem(q),n=nvDono(),c=citados(q),x=c[0],nu=+(s.match(/(?:nivel|nv|level|lvl)\s*(\d[\d.]*)/)?.[1]||'').replace(/\./g,'')||0,ti=TIPOS.findIndex(t=>new RegExp('\\b'+sem(t).replace('venenoso','venen\\w*').replace('terrestre','terra|terrestre')+'s?\\b').test(s)),it=itemCitado(q),l=[];
 if(c.length>1&&/\b(ou|vs|versus|contra|x|compar\w*|melhor|entre|e)\b/.test(s))l.push(compara(c[0],c[1]));
 else if(x){
  if(/fraqu|fraco|contra|ganha|bate|counter|derrot|vence/.test(s))l.push(resp(`Contra ${e(x.nome)}, use`,`<div class="fitas">${fortesContra(x).map(([i])=>fita(i)).join('')}</div>${fortesContra(x).some(y=>y[1]===4)?`<p>${fortesContra(x).filter(y=>y[1]===4).map(y=>TIPOS[y[0]]).join(' e ')} dói em dobro: 5,5 vezes na caça.</p>`:''}`,['p:'+x.id,'Ver a ficha'],['c:tipos','A tabela inteira']));
  if(/captur|pegar|pego|bola|chance|onde|ach(o|ar)|encontr|aparece|fica|cacar/.test(s)){const a=areasDe(x).sort((p,r)=>p.nv-r.nv);l.push(resp(x.leg?`${e(x.nome)} é lendário`:`Onde está ${e(x.nome)}`,x.leg?'<p>Não aparece em área nenhuma. Só na Arena Mística, com um Mystic Ticket, ou no mercado.</p>':`<p>${a.length?a.slice(0,4).map(y=>`<b>${e(y.nome)}</b>, ${y.reg}, a partir do nível ${br(y.nv)}`).join('. '):`Região ${regEsp(x)}, que ainda não está na tabela de áreas do QG`}.</p>${pega(x)?`<p>Chance por bola: Ultra ${br(chance(x,3)*100,2)}%, Beast ${br(chance(x,4)*100,2)}%.</p>`:''}`,['p:'+x.id,'Ver a ficha'],x.leg?['c:mistico','Arena Mística']:['plano:'+x.id,'Montar o plano de captura']))}
  if(/evolu|evolv|vira|pedra|stone/.test(s)&&!l.length)l.push(resp(x.ev.length?`${e(x.nome)} evolui`:`${e(x.nome)} não evolui`,x.ev.length?`<ul>${x.ev.map(([p,nv])=>{const y=DE.get(p);return y?`<li>Vira <b>${e(y.nome)}</b> no nível <b>${nv}</b>, com 1 ${pedraPara(x,y)}</li>`:''}).join('')}</ul>`:`<p>${x.megas.length?'Mas tem Mega Evolução.':'É a última forma.'}</p>`,['p:'+x.id,'Ver a ficha'],['c:evolucao','Como evoluir']));
  if(/vale|preco|vend|quanto/.test(s)&&!l.length)l.push(resp(`Quanto vale ${e(x.nome)}`,`<p>No NPC, com qualidade 1, <b>${br(npc(x))}</b> de ouro. Shiny, ${br(npc(x,1,1))}. Com nota 3,5 ou mais e nível 50, um jogador costuma pagar melhor.</p>`,['valor:'+x.id,'Calcular o meu'],['c:vender','A arte de vender']));
  if(/golpe|ataque|move|skill/.test(s)&&!l.length)l.push(resp(`Golpes de ${e(x.nome)}`,tabGolpes(x,5),['p:'+x.id,'Ver todos']));
  if(/quem e|melhor|bom|forte|presta/.test(s)&&!l.length){const k=posto(x);l.push(resp(e(x.nome),`<p>Soma de base <b>${x.total}</b>: mais forte que ${k}% das espécies. ${fisico(x)?'Bate melhor no físico.':'Bate melhor no especial.'}</p>`,['p:'+x.id,'Ver a ficha']))}}
 if(nu&&/\bxp\b|experiencia|falta|quanto/.test(s))l.push(resp(`XP até o nível ${br(nu)}`,`<p>No total, <b>${br(Math.round(xpTotal(nu)))}</b>.${nu>n?` Do nível ${br(n)} até lá faltam <b>${br(Math.round(xpTotal(nu)-xpTotal(n)))}</b>${melhor(n)?`, umas ${tempo((xpTotal(nu)-xpTotal(n))/(melhor(n).xph*fator()))} no ritmo de hoje`:''}.`:''}</p>`,['c:niveis','Níveis e XP']));
 else if(nu&&/abre|libera|desbloque|onde|area|cacar|hunt|melhor|nivel/.test(s)&&!x){const m=lista(nu).filter(a=>a.r<'c').sort((a,b)=>b.xph-a.xph).slice(0,3);l.push(resp(`No nível ${br(nu)}`,`<p>${REGIOES.filter(r=>r[1]<=nu).map(r=>r[0]).join(', ')} já ${REGIOES.filter(r=>r[1]<=nu).length>1?'estão abertas':'está aberta'}.</p>${m.length?`<p>As três áreas de mais XP sem risco alto: ${m.map(a=>`<b>${e(a.nome)}</b>`).join(', ')}.</p>`:''}`,['c:jornada','A jornada por nível'],['c:area','Como escolher']))}
 if(!x&&ti>=0&&!it){if(/fraqu|fraco|contra|bate|ganha|vence/.test(s))l.push(resp(`Contra ${TIPOS[ti]}, use`,`<div class="fitas">${TIPOS.map((_,i)=>i).filter(i=>um(i,ti)===2).map(fita).join('')}</div>`,['t:'+ti,'Tudo sobre o tipo']));else if(/melhor|forte|pokemon|quais/.test(s))l.push(resp(`Os mais fortes do tipo ${TIPOS[ti]}`,`<p>${melhoresDo(ti).slice(0,6).map(y=>`<b>${e(y.nome)}</b>`).join(', ')}.</p>`,['t:'+ti,'Tudo sobre o tipo']))}
 if(it&&!l.length){const p=PR.itens[it],d=ITENS[it];l.push(resp(e(it),`<p>${e(d[1])}. ${e(d[3])}</p>${p?`<p>Vende por ${[p.gema&&br(p.gema.p)+' gemas',p.ouro&&mil(p.ouro.p)+' de ouro'].filter(Boolean).join(' ou ')}.</p>`:''}`,['i:'+it,'Ver a página'],['c:'+d[2][0],titCap(d[2][0])]))}
 return l}
const fisico=x=>x.b[1]>=x.b[3];let ordTot=null;const posto=x=>{ordTot??=ESP.map(y=>y.total).sort((a,b)=>a-b);let i=0;while(i<ordTot.length&&ordTot[i]<x.total)i++;return Math.round(i/ordTot.length*100)};
const melhoresDo=t=>ESP.filter(x=>x.t.includes(t)&&!x.leg&&x.id<3000&&!x.ev.length).sort((a,b)=>Math.max(b.b[1],b.b[3])+b.total/4-Math.max(a.b[1],a.b[3])-a.total/4);
function compara(a,b){const ab=Math.max(...a.t.map(t=>efeito(t,b.t))),ba=Math.max(...b.t.map(t=>efeito(t,a.t)));return resp(`${e(a.nome)} ou ${e(b.nome)}?`,tabela(['',e(a.nome),e(b.nome)],[...STAT.map((s,i)=>[s,a.b[i]>b.b[i]?`<b>${a.b[i]}</b>`:a.b[i],b.b[i]>a.b[i]?`<b>${b.b[i]}</b>`:b.b[i]]),['Soma',a.total,b.total]])+`<p>${ab===ba?'Nenhum tem vantagem de tipo sobre o outro.':`${e((ab>ba?a:b).nome)} tem vantagem de tipo.`} ${a.total===b.total?'':`No número puro, ${e((a.total>b.total?a:b).nome)} é mais forte.`}</p>`,['p:'+a.id,e(a.nome)],['p:'+b.id,e(b.nome)])}

// ---------- as fichas ----------
const quadro=l=>`<dl class="quadro">${l.filter(x=>x&&x[1]!=null&&x[1]!=='').map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const capa=(s,t,sub,q)=>`<header class="abre">${s}<div><h2>${t}</h2><p>${sub}</p></div></header>${q||''}`;
const sec=(t,h)=>h?`<h3>${t}</h3>${h}`:'';
function tabGolpes(x,max){const l=[...new Set(x.g)].map(i=>GOLPES[i]).sort((a,b)=>b.p-a.p||a.nome.localeCompare(b.nome)),m=max?l.slice(0,max):l;return tabela(['Golpe','Tipo','Forma','Força','Recarga'],m.map(g=>[elo('g:'+g.nome,e(g.nome)),fita(g.t),g.c==='F'?'Físico':'Especial',g.p+(x.t.includes(g.t)?' <span class="peq">×1,5</span>':''),br(recarga(g.p),1)+' s']))}
function arvore(x){const l=familia(x);if(l.length<2&&!l[0][0].megas.length)return'';const um=(y,n,tx)=>`<li style="--n:${n}"><button class="elo fam${y.id===x.id?' on':''}" data-a="wiki" data-v="p:${y.id}">${selo(y.t,'mini')}<b>${e(y.nome)}</b></button><span class="peq">${tx}</span></li>`;
 return`<ul class="arv">${l.map(([y,n])=>{const p=DE.get(PAI.get(y.id)),ev=p?.ev.find(z=>z[0]===y.id);return um(y,n,ev?`nível ${ev[1]} e 1 ${pedraPara(p,y)}`:n?'':'o primeiro')+y.megas.map(m=>DE.get(m)).filter(Boolean).map(m=>um(m,n+1,m.pedra)).join('')}).join('')}</ul>`}
function fEspecie(id){const x=DE.get(+id);if(!x)return naoTem();const ar=areasDe(x).sort((a,b)=>a.nv-b.nv),mx=Math.max(...x.b),def=TIPOS.map((_,i)=>[i,efeito(i,x.t)]),f=v=>def.filter(y=>v(y[1])).map(y=>fita(y[0])).join(''),mega=MEGADE.has(x.id),outras=ESP.filter(y=>y.id!==x.id&&!MEGADE.has(y.id)&&(y.chave.endsWith(' '+x.chave)||x.chave.endsWith(' '+y.chave))),pd=[...new Set(x.t.map(t=>PEDRA[TIPOS[t]]))],P=['Recover','Burn','Rain Dance','Leech Seed','Paralyze','Freeze','Rock Smash','Poison','Dig','Whirlwind','Confusion','Swarm','Rocky Helmet','Fear','Intimidate','Assurance','Iron Defense','Charm'];
 const conta=x.leg?'Lendário: 4 vezes mais forte em tudo':mega?'Mega Evolução':x.elos===1?'Não evolui':x.est===0?'O primeiro da família':x.est===x.elos-1?'A última forma':'A forma do meio';
 return capa(selo(x.t,'grande'),e(x.nome),`nº ${x.id} · ${conta}`,`<div class="fitas">${x.t.map(fita).join('')}</div>`)+
 quadro([['Região',elo('r:'+regEsp(x),regEsp(x))],['Nasce capturado até o nível',pega(x)?x.teto:null],['Venda ao NPC',mega?null:`${br(npc(x))} de ouro`],['Shiny no NPC',mega?null:`${br(npc(x,1,1))} de ouro`],['XP por derrota',pega(x)?br(x.xp):null],['Passiva no PvP',x.pas>=0?elo('c:passivas',P[x.pas]):'não tem']])+
 sec('Os atributos de base',`<div class="barras">${x.b.map((v,i)=>`<div><span>${STAT[i]}</span><i><u style="width:${Math.min(100,v/2)}%;--c:${v===mx?'#c9452f':'#8a6a3c'}"></u></i><b>${v}</b></div>`).join('')}<div class="tot"><span>Soma</span><i></i><b>${x.total}</b></div></div><p>Mais forte que ${posto(x)}% das espécies. ${fisico(x)?`Bate melhor com golpe <b>físico</b>: ponha o Z-Move em Físico.`:`Bate melhor com golpe <b>especial</b>: ponha o Z-Move em Especial.`}</p>`)+
 sec('Quem bate nele',`<div class="quad"><div><b>Dói muito</b><div class="fitas">${f(v=>v>1)||'nada'}</div></div><div><b>Dói pouco</b><div class="fitas">${f(v=>v<1&&v>0)||'nada'}</div></div>${f(v=>v===0)?`<div><b>Não dói</b><div class="fitas">${f(v=>v===0)}</div></div>`:''}<div><b>Ele bate forte em</b><div class="fitas">${TIPOS.map((_,i)=>i).filter(i=>x.t.some(t=>um(t,i)===2)).map(fita).join('')||'nada'}</div></div></div>`)+
 sec('A família',arvore(x))+
 (pega(x)?sec('Onde encontrar',ar.length?tabela(['Área','Região','Abre no nível','XP por derrota'],ar.slice(0,10).map(a=>[elo('a:'+T.indexOf(a),e(a.nome)),a.reg,br(a.nv),br(a.xp)])):`<p>Mora em ${regEsp(x)}. As áreas dessa região ainda não estão na tabela do QG: procure no Mapa do jogo pelo nome.</p>`)+sec('Capturar',tabela(['Bola','Chance','Bolas para ter 50%','Para ter 90%'],BOLAS.map((b,i)=>{const p=chance(x,i);return[b[0],br(p*100,2)+'%',br(Math.ceil(Math.log(.5)/Math.log(1-p))),br(Math.ceil(Math.log(.1)/Math.log(1-p)))]}))+`<p><button class="b pri min" data-a="wiki" data-v="plano:${x.id}">Montar o plano de captura</button></p>`)+sec('O que solta',tabela(['Pedra','Chance','Preço'],pd.map(p=>[elo('i:'+p,p),`${br(x.solta*100,2)}%, ${umEm(x.solta)}`,PR.itens[p]?.ouro?mil(PR.itens[p].ouro.p)+' de ouro':'']))):x.leg&&!mega?sec('Como conseguir',`<p>Na ${elo('c:mistico','Arena Mística')}, sorteado, com chance de 0,50% na Beast Ball. Ou no ${elo('c:mercado','mercado')}, onde lendário vende com qualquer nível.</p>`):mega?sec('Como conseguir',`<p>Com 10 fragmentos de Mega Stone, fabrique a <b>${e(x.pedra)}</b> no Professor Carvalho e use em ${eloEsp(DE.get(MEGADE.get(x.id)))}. Veja ${elo('c:mega','Mega Evolução')}.</p>`):'')+
 sec('Os golpes',tabGolpes(x))+(outras.length?sec('Outras formas',`<p>${outras.map(eloEsp).join(', ')}</p>`):'')}
function fArea(i){const a=T[+i];if(!a)return naoTem();const x=acha(a.esp),ts=a.tl.map(tipoIdx),bons=TIPOS.map((_,j)=>[j,efeito(j,ts)]).filter(y=>y[1]>1).sort((p,q)=>q[1]-p[1]),n=nvDono(),eu=lista(n).find(y=>y.id===a.id);
 return capa(selo(ts,'grande'),e(a.nome),`Área de ${a.reg}, a partir do nível ${br(a.nv)}`,`<div class="fitas">${ts.map(fita).join('')}</div>`)+quadro([['Região',elo('r:'+a.reg,a.reg)],['Pokemon',x?eloEsp(x):e(a.esp)],['XP por derrota',br(a.xp)],['Ouro por derrota',br(a.ouro)],['Shiny',a.sh?'pode sair':'não sai'],['Chance na Ultra Ball',br(a.cap*100,2)+'%']])+
 sec('Quem levar',`<div class="fitas">${bons.map(([j])=>fita(j)).join('')||'qualquer tipo neutro'}</div>${bons.some(b=>b[1]===4)?'<p>Os primeiros valem 5,5 vezes.</p>':''}`)+
 sec('Para você, hoje',eu?quadro([['XP por hora',mil(Math.round(eu.xph*fator()))],['Ouro por hora',mil(Math.round(eu.oh))],['Derrotas por hora',br(eu.kph)],['Risco',risco(eu.r)]])+(a.nv<=n?`<p><button class="b pri min" data-a="ir" data-v="${e(a.nome)}">Ir para lá</button></p>`:''):`<p>${a.nv>n?`Ainda fechada. Faltam ${br(a.nv-n)} níveis.`:'Forte demais para o seu nível. Espere subir um pouco.'}</p>`)+
 sec('O que cai',tabela(['Pedra','Por hora, no seu nível'],[...new Set(a.tl.map(t=>PEDRA[t]))].map(p=>[elo('i:'+p,p),eu&&x?br(eu.kph*x.solta,1):n<a.nv?'abre no nível '+a.nv:'não medido'])))}
function fTipo(i){i=+i;const t=TIPOS[i];if(!t)return naoTem();const g=f=>TIPOS.map((_,j)=>j).filter(f).map(fita).join('')||'nenhum',gs=[...new Map(GOLPES.filter(y=>y.t===i).sort((a,b)=>b.p-a.p).map(y=>[y.nome,y])).values()],ar=T.filter(a=>a.tl.includes(t)),n=nvDono(),ab=ar.filter(a=>a.nv<=n).sort((a,b)=>b.nv-a.nv);
 return capa(selo([i],'grande'),'Tipo '+t,`${ESP.filter(x=>x.t.includes(i)&&x.id<3000).length} espécies e ${ar.length} áreas`)+`<div class="quad"><div><b>Bate forte em</b><div class="fitas">${g(j=>um(i,j)===2)}</div></div><div><b>Bate fraco em</b><div class="fitas">${g(j=>um(i,j)===.5)}</div></div><div><b>Não faz nada em</b><div class="fitas">${g(j=>um(i,j)===0)}</div></div><div><b>Apanha forte de</b><div class="fitas">${g(j=>um(j,i)===2)}</div></div></div>`+
 quadro([['Pedra',elo('i:'+PEDRA[t],PEDRA[t])],['No dia sazonal','dobra ataque, defesa e vida']])+sec('Os mais fortes, sem lendário',tabela(['Pokemon','Soma','Ataque','Atq. Especial'],melhoresDo(i).slice(0,10).map(x=>[eloEsp(x),x.total,x.b[1],x.b[3]])))+
 sec('Áreas abertas para você',ab.length?`<p>${ab.slice(0,12).map(a=>elo('a:'+T.indexOf(a),e(a.nome))).join(', ')}</p>`:'<p>Nenhuma ainda.</p>')+sec('Golpes mais fortes',tabela(['Golpe','Forma','Força'],gs.slice(0,10).map(y=>[elo('g:'+y.nome,e(y.nome)),y.c==='F'?'Físico':'Especial',y.p])))}
function fRegiao(r){const i=REGIOES.findIndex(x=>x[0]===r);if(i<0)return naoTem();const n=REGIOES[i][1],ar=T.filter(a=>a.reg===r).sort((a,b)=>a.nv-b.nv),b=BOSS.find(x=>x[0]===r),es=ESP.filter(x=>x.id<3000&&!x.leg&&regEsp(x)===r);
 return capa(sinal('mapa','#4fa8ff','grande'),r,`Abre no nível ${br(n)} de treinador`)+quadro([['Espécies',es.length],['Áreas na tabela',ar.length||'só no Mapa do jogo'],['Nível dos chefes',b?br(b[1]):null],['Shiny',r==='Outland'?'não sai':'pode sair']])+(b?sec('Os três chefes',`<p>${b[2]}. Precisa de cinco pokemon no nível ${br(b[1])}. Veja ${elo('c:boss','Chefes')}.</p>`):r==='Outland'?sec('Para que serve',`<p>Juntar token e fragmento, e não subir de nível. Veja ${elo('c:outland','Outland')}.</p>`):'')+
 sec('As áreas',ar.length?tabela(['Nível','Área','Tipos','XP por derrota'],ar.map(a=>[br(a.nv),elo('a:'+T.indexOf(a),e(a.nome)),a.tipos,br(a.xp)])):`<p>${es.slice(0,60).map(eloEsp).join(', ')}${es.length>60?' e mais '+(es.length-60):''}.</p>`)}
function fItem(n){const d=ITENS[n];if(!d)return naoTem();const p=PR.itens[n],ts=d[4],nv=nvDono(),ar=ts?lista(nv).filter(a=>a.r<'c'&&a.tl.some(t=>PEDRA[t]===n)).map(a=>({a,q:a.kph*(acha(a.esp)?.solta||.002)})).sort((x,y)=>y.q-x.q).slice(0,8):[],m=MULT.filter(x=>x[0]<=nv).pop()?.[1],out={'Boss Token':1e4,'Key Fragment':25e4,'Bicycle Fragment':25e4,'Shiny Stone Fragment':25e4,'Sacrifice Bone':25e4}[n];
 return capa(ts?selo(ts,'grande'):sinal(d[0],'#ffc84a','grande'),e(n),e(d[1]))+quadro([['Vende rápido',p?.gema?br(p.gema.p)+' gemas':null],['Preço do meio',p?.gema?br(p.gema.m)+' gemas':null],['Em ouro, rápido',p?.ouro?mil(p.ouro.p):null],['Em ouro, meio',p?.ouro?mil(p.ouro.m):null],['Você tem',tenho(n)?br(tenho(n)):null],['Sobra para você em cada um',p?.gema?br(p.gema.p*.85,1)+' gemas':p?.ouro?mil(Math.round(p.ouro.p*.85))+' de ouro':null]])+
 sec('De onde vem',`<p>${e(d[3])}</p>${out&&m?`<p>No seu nível: <b>${umEm(m/out)}</b> derrotas.</p>`:''}`)+(ts?sec('Onde cai mais, no seu nível',ar.length?tabela(['Área','Por hora'],ar.map(({a,q})=>[elo('a:'+T.indexOf(a),e(a.nome)),br(q,1)])):'<p>Nenhuma área aberta ainda.</p>')+sec('Quem evolui com ela',`<p>${ESP.filter(x=>x.id<3000&&x.ev.some(([q])=>DE.has(q)&&pedraPara(x,DE.get(q))===n)).slice(0,40).map(eloEsp).join(', ')}</p>`):'')+
 sec('Leia também',`<p>${d[2].map(c=>elo('c:'+c,titCap(c))).join(', ')}</p>`)}
function fGolpe(n){const l=GOLPES.map((g,i)=>[g,i]).filter(x=>x[0].nome===n);if(!l.length)return naoTem();const ids=new Set(l.map(x=>x[1])),q=ESP.filter(x=>x.id<3000&&x.g.some(i=>ids.has(i))),t=l[0][0].t,fs=[...new Set(l.map(x=>x[0].p))].sort((a,b)=>b-a);
 return capa(selo([t],'grande'),e(n),`Golpe do tipo ${TIPOS[t]}`)+quadro([['Tipo',fita(t)],['Força',fs.length>3?`de ${fs[fs.length-1]} a ${fs[0]}`:fs.join(', ')],['Recarga',fs.length>1?`de ${br(recarga(fs[fs.length-1]),1)} a ${br(recarga(fs[0]),1)} s`:br(recarga(fs[0]),1)+' s'],['Forma',[...new Set(l.map(x=>x[0].c==='F'?'Físico':'Especial'))].join(' ou ')]])+sec('Bate forte em',`<div class="fitas">${TIPOS.map((_,i)=>i).filter(i=>um(t,i)===2).map(fita).join('')||'nenhum'}</div>`)+sec(`Quem usa (${q.length})`,`<p>${q.slice(0,80).map(eloEsp).join(', ')}${q.length>80?' e mais '+(q.length-80):''}</p>`)+'<p class="peq">A força do mesmo golpe muda conforme o pokemon.</p>'}
const naoTem=()=>'<p>Esta página não existe. Use a busca em cima.</p>';

// ---------- as telas ----------
let onde='',volta=[],ultAba='',filtro={p:{t:'',o:'total',n:24},a:{r:'',t:'',n:24},g:{t:'1',n:30}};
const pagCap=c=>{const l=doVol(c.v),i=CAPS.indexOf(c),ant=CAPS[i-1],prox=CAPS[i+1],ss=c.sec.filter(s=>s.t),par=parecidos(c);
 return`<div class="linha entre wtopo"><label class="c so-cel cresce">Capítulo<select data-i="wcap">${l.map(x=>`<option value="${x.id}"${x===c?' selected':''}>${e(x.tit)}</option>`).join('')}</select></label></div><div class="livro wl"><div class="lista"><div class="lombada" style="--a:${VOL[c.v-1][2]}"><b>${VOL[c.v-1][0]}</b><span>Livro ${c.v}</span></div>${l.map((x,j)=>`<button data-a="wiki" data-v="c:${x.id}" class="${x===c?'on':''}"><span class="visto${leu(x)?' sim':''}">${leu(x)?'✓':j+1}</span><span>${e(x.tit)}</span></button>`).join('')}</div>
 <article class="folha"><header class="abre">${sinal(VOL[c.v-1][3],VOL[c.v-1][2],'grande')}<div><h2>${e(c.tit)}</h2><p>${e(c.sub)}</p></div></header>${ss.length>2?`<nav class="indice" aria-label="Nesta página">${c.sec.map((s,j)=>s.t?`<button data-a="wsec" data-v="${j}">${e(s.t)}</button>`:'').join('')}</nav>`:''}${c.sec.map((s,j)=>`<section id="ws-${j}"${!j?' class="cedo"':''}>${s.t?`<h3>${e(s.t)}</h3>`:''}${corpo(s.l)}</section>`).join('')}
 <h3>Leia também</h3><div class="grade g3">${par.map(x=>`<button class="cartao" data-a="wiki" data-v="c:${x.id}"><b>${e(x.tit)}</b><span>${e(x.sub)}</span></button>`).join('')}</div>
 <div class="linha entre vira">${ant?`<button class="b" data-a="wiki" data-v="c:${ant.id}">Anterior</button>`:'<span></span>'}<span class="peq">página ${i+1} de ${CAPS.length}</span><button class="b pri" data-a="wlida" data-v="${c.id}|${prox?.id||''}">${prox?'Entendi, próxima':'Entendi'}</button></div></article></div>`};
const EXEMPLOS=['onde capturar Eevee','fraqueza do Gengar','como vender mais rápido','o que fazer às 18h','Charizard ou Blastoise','quanto XP até o nível 300'];
function estante(){const li=CAPS.filter(leu).length,prox=CAPS.find(c=>!leu(c))||CAPS[0],n=nvDono(),rec=[prox,...(n<100?['captura','tipos','erros']:n<150?['jornada','outland','nota']:n<500?['outland','vender','boss']:['quatro','zmove','torre']).map(i=>CAP.get(i)).filter(c=>c!==prox)].slice(0,3);
 return`<div class="placa"><h2>Pergunte ou procure</h2><p class="fraco">Escreva do seu jeito. Entende começo de palavra, letra trocada e pergunta inteira.</p><div class="linha chips">${EXEMPLOS.map(x=>`<button class="b min" data-a="wbusca" data-v="${e(x)}">${e(x)}</button>`).join('')}</div></div>
 <div class="estante mt">${VOL.map(([t,s,c,k],i)=>{const l=doVol(i+1),f=l.filter(leu).length;return`<button class="capa" data-a="wvol" data-v="${i+1}" style="--a:${c}">${desenho(SINAL[k],'#1b1430')}<b>${t}</b><span>${s}</span><i><u style="width:${f/l.length*100}%"></u></i><em>${f} de ${l.length} capítulos</em></button>`}).join('')}<button class="capa" data-a="aba" data-v="biblioteca.pokemon" style="--a:#d7cfe8">${desenho(SINAL.lupa,'#1b1430')}<b>Enciclopédia</b><span>${br(ESP.length)} pokemon, áreas, itens e golpes</span><i></i><em>${br(ESP.length+T.length+Object.keys(ITENS).length+new Set(GOLPES.map(g=>g.nome)).size)} fichas</em></button></div>
 <h2 class="mt">${li?'Continue a leitura':'Por onde começar'}</h2><div class="grade g3 mt">${rec.map(c=>`<button class="placa achado" data-a="wiki" data-v="c:${c.id}"><span class="fraco peq">${VOL[c.v-1][0]}</span><h3>${e(c.tit)}</h3><p class="fraco peq">${e(c.sub)}</p></button>`).join('')}</div>`}
const opT=(v,tudo='Todos')=>`<option value="">${tudo}</option>`+TIPOS.map((t,i)=>`<option value="${i}"${String(i)===v?' selected':''}>${t}</option>`).join('');
const maisB=(k,n,tot)=>n<tot?`<button class="b mt" data-a="wmais" data-v="${k}">Ver mais ${br(Math.min(24,tot-n))} de ${br(tot-n)}</button>`:'';
function listaP(){const f=filtro.p,OR={total:['Mais fortes',x=>-x.total],atk:['Mais ataque',x=>-x.b[1]],spa:['Mais ataque especial',x=>-x.b[3]],hp:['Mais vida',x=>-x.b[0]],vel:['Mais velozes',x=>-x.b[5]],npc:['Valem mais no NPC',x=>-npc(x)],facil:['Mais fáceis de capturar',x=>x.teto],num:['Número',x=>x.id]},l=ESP.filter(x=>f.t===''||x.t.includes(+f.t)).filter(x=>f.o!=='facil'||pega(x)).sort((a,b)=>OR[f.o][1](a)-OR[f.o][1](b)||a.id-b.id);
 return`<div class="placa"><form><label class="c">Tipo<select data-i="wpt">${opT(f.t)}</select></label><label class="c cresce">Ordem<select data-i="wpo">${Object.entries(OR).map(([k,[t]])=>`<option value="${k}"${k===f.o?' selected':''}>${t}</option>`).join('')}</select></label></form><div class="fichas mt">${l.slice(0,f.n).map(x=>`<button data-a="wiki" data-v="p:${x.id}">${selo(x.t,'mini')}<span class="t"><b>${e(x.nome)}</b><span class="fraco peq">${x.t.map(t=>TIPOS[t]).join(' e ')}</span></span><span class="peq">${f.o==='npc'?mil(npc(x)):f.o==='facil'?br(chance(x,3)*100,2)+'%':f.o==='atk'?x.b[1]:f.o==='spa'?x.b[3]:f.o==='hp'?x.b[0]:f.o==='vel'?x.b[5]:x.total}</span></button>`).join('')}</div>${maisB('p',f.n,l.length)}</div>`}
function listaA(){const f=filtro.a,l=T.map((a,i)=>[a,i]).filter(([a])=>(!f.r||a.reg===f.r)&&(f.t===''||a.tl.includes(TIPOS[+f.t]))).sort((a,b)=>a[0].nv-b[0].nv);
 return`<div class="placa"><form><label class="c">Região<select data-i="war"><option value="">Todas</option>${[...new Set(T.map(a=>a.reg))].map(r=>`<option${r===f.r?' selected':''}>${r}</option>`).join('')}</select></label><label class="c cresce">Tipo do selvagem<select data-i="wat">${opT(f.t)}</select></label></form><div class="fichas mt">${l.slice(0,f.n).map(([a,i])=>`<button data-a="wiki" data-v="a:${i}">${selo(a.tl.map(tipoIdx),'mini')}<span class="t"><b>${e(a.nome)}</b><span class="fraco peq">${a.reg}</span></span><span class="peq">nível ${br(a.nv)}</span></button>`).join('')}</div>${maisB('a',f.n,l.length)}<p class="fraco peq mt">Kalos, Alola, Galar e Paldea: ${REGIOES.slice(6).map(r=>elo('r:'+r[0],r[0])).join(', ')}</p></div>`}
const listaI=()=>`<div class="placa"><div class="fichas">${Object.entries(ITENS).map(([n,d])=>`<button data-a="wiki" data-v="i:${e(n)}">${d[4]?selo(d[4],'mini'):sinal(d[0],'#ffc84a','mini')}<span class="t"><b>${e(n)}</b><span class="fraco peq">${e(d[1])}</span></span></button>`).join('')}</div></div>`;
function listaG(){const f=filtro.g,l=[...new Map(GOLPES.filter(g=>f.t===''||g.t===+f.t).sort((a,b)=>b.p-a.p).map(g=>[g.nome,g])).values()];return`<div class="placa"><h2>Os tipos</h2><div class="fitas mt">${TIPOS.map((_,i)=>fita(i)).join('')}</div><h2 class="mt">Os golpes</h2><form class="mt"><label class="c cresce">Tipo<select data-i="wgt">${opT(f.t)}</select></label></form><div class="fichas mt">${l.slice(0,f.n).map(g=>`<button data-a="wiki" data-v="g:${e(g.nome)}">${selo([g.t],'mini')}<span class="t"><b>${e(g.nome)}</b><span class="fraco peq">${g.c==='F'?'Físico':'Especial'}</span></span><span class="peq">${g.p}</span></button>`).join('')}</div>${maisB('g',f.n,l.length)}</div>`}
const listaD=()=>`<div class="grade g3">${DICIO().map(([t,x])=>`<div class="placa palavra"><h3>${t}</h3><p>${x}</p></div>`).join('')}</div>`;
const SELOG={c:'Livro',d:'Dicionário',i:'Item',t:'Tipo',r:'Região',p:'Pokemon',a:'Área',g:'Golpe'};
const desenhoDoc=x=>x.g==='p'?selo(x.x.t,'mini'):x.g==='t'?selo([+x.k.slice(2)],'mini'):x.g==='a'?selo(T[+x.k.slice(2)].tl.map(tipoIdx),'mini'):x.g==='c'?sinal(VOL[x.c.v-1][3],VOL[x.c.v-1][2],'mini'):x.g==='g'?selo([GOLPES.find(g=>g.nome===x.tit).t],'mini'):sinal(x.g==='r'?'mapa':ITENS[x.tit]?.[0]||'lupa','#ffc84a','mini');
function achados(q){const{r,corr,t}=procura(q),di=responde(q);return`${di.map(d=>`<div class="folha responde"><h2>${d.t}</h2>${d.h}<div class="linha">${d.b.map(([k,x],i)=>`<button class="b min${i?'':' pri'}" data-a="wiki" data-v="${e(k)}">${x}</button>`).join('')}</div></div>`).join('')}${corr.length?`<p class="fraco peq mt">Procurei por ${corr.map(c=>`“${e(c[1])}”`).join(', ')}.</p>`:''}${r.length?`<div class="placa mt"><h2>${di.length?'Também fala disso':'O que achei'}</h2><div class="fichas so1 mt">${r.map(x=>`<button data-a="wiki" data-v="${e(x.k+(x.s?'#'+x.s:''))}">${desenhoDoc(x)}<span class="t"><b>${grifa(x.tit,t)}</b><span class="fraco peq">${x.g==='c'||x.g==='d'||x.g==='i'?trecho(x.tx,t):e(x.tx)}</span></span><span class="peq fraco">${SELOG[x.g]}</span></button>`).join('')}</div></div>`:di.length?'':'<div class="placa mt"><p>Não achei nada com isso. Tente uma palavra só, como captura, vender ou Gengar.</p></div>'}`}
const RAIZ={estante,pokemon:listaP,areas:listaA,itens:listaI,golpes:listaG,palavras:listaD};
function miolo(){const q=(busca.livro||'').trim();if(aba.biblioteca!==ultAba){ultAba=aba.biblioteca;onde='';volta=[]}if(q.length>1)return lupando?mesaLupa():achados(q);if(!onde)return(RAIZ[aba.biblioteca]||estante)();const i=onde.indexOf(':'),k=onde.slice(0,i),v=onde.slice(i+1);
 if(k==='c')return CAP.has(v)?pagCap(CAP.get(v)):naoTem();if(k==='d')return listaD();return`<article class="folha larga">${({p:fEspecie,a:fArea,t:fTipo,r:fRegiao,i:fItem,g:fGolpe}[k]||naoTem)(v)}</article>`}
function pagina(){const li=CAPS.filter(leu).length,q=(busca.livro||'').trim();return`<div class="linha entre mt wbusca"><label class="c cresce busca">Procurar na Biblioteca<input data-i="livro" type="search" autocomplete="off" value="${e(busca.livro||'')}" placeholder="Pergunte: onde capturar Eevee?"></label><span class="progresso"><span class="fraco peq">${li} de ${CAPS.length} capítulos lidos</span><span class="barra" style="--c:var(--ok)"><i style="width:${li/CAPS.length*100}%"></i></span></span></div><div id="r-livro" class="mt">${onde||q.length>1?'<div class="linha wvolta"><button class="b min" data-a="wvolta">Voltar</button><button class="b min" data-a="wcasa">A estante</button></div>':''}${miolo()}</div>`}
const resultado=()=>{const q=(busca.livro||'').trim();return(onde||q.length>1?'<div class="linha wvolta"><button class="b min" data-a="wvolta">Voltar</button><button class="b min" data-a="wcasa">A estante</button></div>':'')+miolo()};
const topo=()=>{$('main').scrollTop=0;scrollTo(0,0)};
// ---------- a lupa: passa por cima dos livros enquanto procura, e acende o que achou ----------
let lupando=false,relogio=0,ultQ='';
const mesaLupa=()=>`<div class="placa lupando" role="status"><div class="mesa" aria-hidden="true">${Array.from({length:16},(_,i)=>`<i style="--a:${VOL[i*5%VOL.length][2]};--h:${44+i*17%23}px;--i:${i}"></i>`).join('')}<span>${desenho('001111000,010000100,100110010,101000010,100000010,010000100,001111110,000000111,000000011','#ffe9a8')}</span></div><p>Procurando nos livros</p></div>`;
const acende=(el,c,ms)=>{if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c);clearTimeout(el._ac);el._ac=setTimeout(()=>el.classList.remove(c),ms)};
function caca(){const q=(busca.livro||'').trim();clearTimeout(relogio);if(q.length<2){lupando=false;ultQ='';por('#r-livro',resultado());return}if(q===ultQ)return;if(!lupando){lupando=true;SOM.toca('procura')}por('#r-livro',resultado());relogio=setTimeout(()=>{lupando=false;ultQ=q;if(pag!=='biblioteca')return;const el=$('#r-livro');por(el,resultado());el.querySelectorAll('.fichas.so1>button').forEach((b,i)=>b.style.setProperty('--i',i));acende(el,'chegou',2600);SOM.toca(el.querySelector('.responde,.so1')?'achou':'naoAchou')},1000)}
// abriu um resultado: vai até o pedaço certo, ilumina o título e passa o marca-texto nas palavras
function ilumina(q,s){const{t}=termos(q),f=document.querySelector('#r-livro .folha.larga,#r-livro article.folha');if(!f)return;let alvo=s!==undefined&&document.getElementById('ws-'+s),tit=alvo&&alvo.querySelector('h3');
 if(!alvo){let m=0;for(const h of f.querySelectorAll('h3')){const v=palavras(h.textContent).reduce((a,w)=>a+(t.get(raiz(w))||0),0)*(h.nextElementSibling?1:0);if(v>m&&h.textContent!=='Leia também'){m=v;tit=h}}}
 const nos=[];if(alvo||!tit){const w=document.createTreeWalker(alvo||f,4);while(w.nextNode())if(!w.currentNode.parentElement.closest('button.b,nav,svg,h2,h3,th,.cartao'))nos.push(w.currentNode)}else for(let x=tit.nextElementSibling;x&&x.tagName!=='H3';x=x.nextElementSibling){const w=document.createTreeWalker(x,4);while(w.nextNode())if(!w.currentNode.parentElement.closest('button.b,svg,th'))nos.push(w.currentNode)}
 let k=0;for(const no of nos){if(k>23)break;const tx=no.nodeValue;let i=0,fr=null;for(const m of tx.matchAll(/[\p{L}\d-]+/gu)){if(k>23||!bate(m[0],t))continue;fr=fr||document.createDocumentFragment();fr.append(tx.slice(i,m.index));const g=document.createElement('mark');g.textContent=m[0];g.style.setProperty('--i',k++);fr.append(g);i=m.index+m[0].length}if(fr){fr.append(tx.slice(i));no.replaceWith(fr)}}
 (tit||f.querySelector('header.abre')).scrollIntoView({block:tit?'start':'nearest'});acende(tit||f.querySelector('header.abre'),'luz',4200);acende(f,'chegou',4200);SOM.toca('achou')}
function vai(v){if(v.startsWith('plano:')){busca.cap=DE.get(+v.slice(6))?.nome||'';aba.calc='capturar';aba.capturar='um';abre('calc');return}if(v.startsWith('valor:')){vendeN.n=DE.get(+v.slice(6))?.nome||'';aba.precos='vender';abre('precos');return}
 const[k,s]=v.split('#'),q=(busca.livro||'').trim();clearTimeout(relogio);lupando=false;ultQ='';volta.push([onde,busca.livro||'']);if(volta.length>40)volta.shift();onde=k;busca.livro='';if(pag!=='biblioteca')abre('biblioteca');else{desenha();topo()}if(q.length>1)ilumina(q,s);else if(s)document.getElementById('ws-'+s)?.scrollIntoView()}
// de outra tela do app direto para uma página daqui
function mostra(v){ultAba=aba.biblioteca='estante';vai(v)}
const ACOESW={wiki:vai,wsec(v){document.getElementById('ws-'+v)?.scrollIntoView({behavior:'smooth'})},wtipo(v){tipoVe=+v;desenha()},wvol(v){const l=doVol(+v);vai('c:'+(l.find(c=>!leu(c))||l[0]).id)},
 wvolta(){if((busca.livro||'').trim().length>1)busca.livro='';else{const[o,q]=volta.pop()||['',''];onde=o;busca.livro=q}desenha();topo()},wcasa(){onde='';volta=[];busca.livro='';ultAba=aba.biblioteca='estante';desenha();topo()},
 wbusca(v){busca.livro=v;ultQ='';lupando=true;SOM.toca('procura');desenha();topo();caca()},wmais(v){filtro[v].n+=24;desenha()},wlida(v){const[c,p]=v.split('|');if(!D.lidos?.['w:'+c])SOM.toca('licao');D.lidos={...D.lidos,['w:'+c]:1};if(p){onde='c:'+p}else onde='';salvar();desenha();topo()}};
const muda=(k,c)=>()=>{filtro[k][c]=busca['w'+k+c];filtro[k].n=24;desenha()};
const DIGITA={wcap(){vai('c:'+busca.wcap)},wpt:muda('p','t'),wpo:muda('p','o'),war:muda('a','r'),wat:muda('a','t'),wgt:muda('g','t')};
const vendeN={};
return{pagina,resultado,caca,acoes:ACOESW,digita:DIGITA,mostra,ESP,DE,PAI,MEGADE,CAPS,ITENS,TIPOS,acha,chance,areasDe,familia,regEsp,nota,notaFim,npc,pontosAltar,pega,efeito,selo,sinal,fita,elo,eloEsp,tabela,procura,responde,citados,indice,tipoIdx,fortesContra,DIF,EF,vendeN,pedraPara,limpa(){onde='';volta=[];busca.livro=''}}})();
Object.assign(acoes,WIKI.acoes);Object.assign(aoDigitar,WIKI.digita);
