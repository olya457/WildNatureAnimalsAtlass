import { Biome } from '../types';

export const BIOMES: Biome[] = [
  {
    id: 'rainforest',
    name: 'Tropical Rainforest',
    emoji: '\uD83C\uDF33',
    shortDescription: 'Dense forests near the equator with year-round warmth and heavy rainfall',
    climate: 'Warm, humid, 2000\u20134000 mm rain per year',
    location: 'Amazon, Congo Basin, South-East Asia',
    keyFeatures: [
      'Four vertical layers: emergent, canopy, understory, forest floor',
      'Contains over 50% of known plant and animal species',
      'Average temperature 24\u201327\u00B0C year-round',
      'Very little sunlight reaches the ground',
    ],
    description:
      'Tropical rainforests are the most biodiverse land biome on Earth. They cover only about 6% of the land surface yet host more than half of all known plant and animal species. Dense evergreen vegetation forms distinct vertical layers, each supporting its own community of life. Leaves in the canopy absorb most of the sunlight, keeping the forest floor dim and moist. Decomposition is fast thanks to warm humid conditions, which recycles nutrients quickly back into the soil. Rainforests regulate regional weather patterns, act as giant carbon stores, and are a source of many medicines and foods used worldwide.',
    conservationThreats: [
      'Deforestation for agriculture and cattle',
      'Logging of hardwood trees',
      'Mining and road construction',
      'Climate change shifting rainfall patterns',
    ],
  },
  {
    id: 'savanna',
    name: 'Savanna',
    emoji: '\uD83C\uDF3E',
    shortDescription: 'Warm grasslands with scattered trees and distinct wet and dry seasons',
    climate: 'Warm all year, 500\u20131500 mm rain, wet and dry seasons',
    location: 'East and southern Africa, northern Australia, South America',
    keyFeatures: [
      'Vast open grasslands dotted with drought-resistant trees',
      'Distinct wet and dry seasons drive animal migration',
      'Home to large herbivore herds and apex predators',
      'Frequent natural fires help maintain grass dominance',
    ],
    description:
      'Savannas occupy about 20% of the land on Earth and support some of the most recognizable wildlife spectacles, including the great migrations of wildebeest and zebra in East Africa. The wet season brings an explosion of green growth while the long dry season forces herds to travel hundreds of kilometers in search of water. Trees such as acacia and baobab survive through deep roots and water storage. Grasses regrow quickly after fires, which are a natural part of the ecosystem.',
    conservationThreats: [
      'Expansion of agriculture and ranching',
      'Fencing that blocks migration corridors',
      'Illegal hunting and ivory trade',
      'Changing fire regimes due to human activity',
    ],
  },
  {
    id: 'tundra',
    name: 'Tundra',
    emoji: '\u2744\uFE0F',
    shortDescription: 'Cold treeless plains with permanently frozen soil below the surface',
    climate: 'Extremely cold, less than 250 mm of precipitation per year',
    location: 'Arctic regions, high mountains worldwide',
    keyFeatures: [
      'Permafrost layer preserves ice-age remains',
      'Short 6\u20138 week growing season',
      'Low biodiversity but highly specialized species',
      'Massive summer insect populations feed migratory birds',
    ],
    description:
      'The tundra is one of the harshest biomes on Earth, defined by cold, a short growing season and a permanently frozen subsoil called permafrost. Plants are small, slow-growing and hug the ground to escape freezing winds. Animals either stay year-round using thick fur, blubber and behavioral adaptations, or migrate in for the brief summer bloom. The tundra plays a crucial role in the global climate because it stores huge amounts of carbon in its frozen soil. Warming temperatures now threaten to release this carbon as greenhouse gases.',
    conservationThreats: [
      'Rapid Arctic warming and melting permafrost',
      'Oil and gas extraction',
      'Shipping routes opening as sea ice retreats',
      'Industrial pollution carried by wind and ocean currents',
    ],
  },
  {
    id: 'ocean',
    name: 'Oceans & Coasts',
    emoji: '\uD83C\uDF0A',
    shortDescription: 'The planet\u2019s largest biome covering more than 70% of Earth\u2019s surface',
    climate: 'Varies hugely by latitude and depth',
    location: 'All five ocean basins worldwide',
    keyFeatures: [
      'Contains about 97% of Earth\u2019s water',
      'Produces more than half of the oxygen we breathe',
      'Coral reefs shelter 25% of marine species',
      'Average depth is almost 3,700 meters',
    ],
    description:
      'Oceans are Earth\u2019s largest life-support system. They regulate temperature, store heat, drive weather and absorb roughly a quarter of human-made carbon dioxide. Sunlit shallow waters host most ocean life, including coral reefs, kelp forests and rich coastal zones. In the deep, specialized creatures thrive around hydrothermal vents, feeding on chemical energy instead of sunlight. Understanding ocean life is essential because the health of the seas directly affects the climate and food security for billions of people.',
    conservationThreats: [
      'Overfishing and destructive fishing gear',
      'Plastic pollution',
      'Ocean acidification from CO\u2082 absorption',
      'Coral bleaching from rising temperatures',
    ],
  },
  {
    id: 'desert',
    name: 'Deserts',
    emoji: '\uD83C\uDFDC\uFE0F',
    shortDescription: 'Arid environments with less than 250 mm of rainfall per year',
    climate: 'Hot or cold, very dry, extreme temperature swings',
    location: 'Sahara, Gobi, Atacama, Arabian, Australian Outback',
    keyFeatures: [
      'Less than 250 mm of precipitation annually',
      'Hot deserts often exceed 45\u00B0C during the day',
      'Cold deserts like the Gobi can drop to \u221240\u00B0C',
      'Plants and animals are highly water-efficient',
    ],
    description:
      'Deserts cover about one fifth of Earth\u2019s land surface. Life here revolves around conserving water and surviving temperature extremes. Many animals are nocturnal, emerging only after sunset to hunt and forage when temperatures drop. Plants such as cacti store water in thick stems and protect themselves with spines. Despite the harsh conditions, deserts are surprisingly biodiverse and contain ancient cultural landscapes and geological formations found nowhere else.',
    conservationThreats: [
      'Overgrazing leading to desertification',
      'Groundwater depletion',
      'Off-road vehicle damage to fragile soils',
      'Climate change expanding desert regions',
    ],
  },
  {
    id: 'mountains',
    name: 'Mountains',
    emoji: '\u26F0\uFE0F',
    shortDescription: 'High elevation ecosystems with distinct vertical climate zones',
    climate: 'Colder with altitude, intense sunlight, thin air',
    location: 'Himalayas, Andes, Rockies, Alps, Atlas',
    keyFeatures: [
      'Temperature drops roughly 6\u00B0C per 1000 m of elevation',
      'Vertical zones from forest to alpine to snow',
      'Headwaters of most major rivers',
      'Home to species found nowhere else (endemics)',
    ],
    description:
      'Mountains act like vertical journeys through biomes. As you climb, temperature drops and vegetation changes from forest to shrubs to alpine meadow and finally bare rock and snow. Many species living here are specialists adapted to low oxygen, UV radiation and cold. Mountain ranges also store vast amounts of freshwater in snowpacks and glaciers, providing drinking water and irrigation for lowland regions hundreds of kilometers away.',
    conservationThreats: [
      'Glacier retreat and reduced snowpack',
      'Habitat fragmentation from roads and development',
      'Tourism pressure on fragile alpine zones',
      'Shifting species ranges as climate warms',
    ],
  },
  {
    id: 'wetlands',
    name: 'Wetlands',
    emoji: '\uD83E\uDE94',
    shortDescription: 'Water-saturated lands including marshes, swamps, bogs and mangroves',
    climate: 'Highly variable depending on latitude',
    location: 'Global, including Pantanal, Everglades, Okavango',
    keyFeatures: [
      'Natural water filters that purify runoff',
      'Store and slow flood water',
      'Carbon-rich peat stores lock away CO\u2082',
      'Vital breeding grounds for fish and birds',
    ],
    description:
      'Wetlands are among the most productive ecosystems on Earth. Water-logged soils slow decomposition and build carbon-rich peat layers that lock away enormous amounts of carbon. They buffer coasts from storms, filter pollutants and recharge underground aquifers. Many migratory birds rely on specific wetlands as stopover points on journeys that may cover thousands of kilometers. Despite their value, wetlands are disappearing three times faster than forests.',
    conservationThreats: [
      'Drainage for agriculture and development',
      'Pollution from fertilizer runoff',
      'Invasive species altering water flows',
      'Sea-level rise drowning coastal wetlands',
    ],
  },
  {
    id: 'temperate-forest',
    name: 'Temperate Forest',
    emoji: '\uD83C\uDF42',
    shortDescription: 'Four-season forests with mixed deciduous and coniferous trees',
    climate: 'Warm summers, cold winters, 500\u20131500 mm rain',
    location: 'Europe, North America, East Asia, parts of South America',
    keyFeatures: [
      'Distinct four seasons shape life cycles',
      'Deciduous trees shed leaves to conserve water in winter',
      'Rich leaf-litter soils support a wide food web',
      'Home to migratory and hibernating species',
    ],
    description:
      'Temperate forests experience all four seasons, which drives dramatic shifts in plant and animal life throughout the year. Many animals either hibernate, migrate or adapt by growing thicker coats for winter. Leaf-fall in autumn feeds a rich soil food web of fungi, bacteria and insects that recycle nutrients. Though less famous than tropical rainforests, temperate forests support a remarkable diversity of birds, mammals and insects and are a classic example of ecosystems shaped by seasonal rhythm.',
    conservationThreats: [
      'Logging and conversion to farmland',
      'Invasive insects and plant diseases',
      'Fragmentation by roads and suburbs',
      'Air pollution and acid rain in some regions',
    ],
  },
];

export const getBiomeById = (id: string) => BIOMES.find(b => b.id === id);
