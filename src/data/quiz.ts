import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'Biology',
    question: 'Which group of animals feeds its young with milk?',
    options: ['Reptiles', 'Mammals', 'Birds', 'Amphibians'],
    correctIndex: 1,
    explanation:
      'Mammals are defined by producing milk through mammary glands. Even egg-laying mammals like the platypus feed their young with milk.',
  },
  {
    id: 'q2',
    category: 'Biology',
    question: 'What is the largest land animal on Earth?',
    options: ['White rhinoceros', 'African elephant', 'Giraffe', 'Hippopotamus'],
    correctIndex: 1,
    explanation:
      'African elephants can weigh up to 6 tons and are the largest land animals. Their closest relatives today are manatees and hyraxes.',
  },
  {
    id: 'q3',
    category: 'Conservation',
    question: 'What does "Endangered" mean on the IUCN Red List?',
    options: [
      'Population is stable',
      'Species is at very high risk of extinction',
      'Species is already extinct',
      'Population is growing rapidly',
    ],
    correctIndex: 1,
    explanation:
      'Endangered is the second most severe IUCN category. Species here face a very high risk of extinction in the wild unless conservation acts.',
  },
  {
    id: 'q4',
    category: 'Behavior',
    question: 'Which animal uses echolocation to hunt and navigate?',
    options: ['Eagle', 'Dolphin', 'Tiger', 'Flamingo'],
    correctIndex: 1,
    explanation:
      'Dolphins and bats use echolocation \u2014 sending out sound waves and reading echoes to find prey or navigate in darkness.',
  },
  {
    id: 'q5',
    category: 'Habitat',
    question: 'Which biome covers most of Earth\u2019s surface?',
    options: ['Tundra', 'Desert', 'Ocean', 'Tropical rainforest'],
    correctIndex: 2,
    explanation:
      'Oceans cover more than 70% of Earth\u2019s surface and contain around 97% of all the water on the planet.',
  },
  {
    id: 'q6',
    category: 'Biology',
    question: 'A koala is a marsupial. What does that mean?',
    options: [
      'It lays eggs',
      'Its babies develop in a pouch',
      'It cannot climb trees',
      'It lives only in water',
    ],
    correctIndex: 1,
    explanation:
      'Marsupial young are born very small and continue developing in the mother\u2019s pouch. Kangaroos and possums are also marsupials.',
  },
  {
    id: 'q7',
    category: 'Behavior',
    question: 'Why do penguins huddle together in colonies?',
    options: ['To scare predators', 'To conserve body heat', 'To fish', 'To migrate'],
    correctIndex: 1,
    explanation:
      'Penguins rotate positions within huddles to share warmth. This lowers energy use in the extreme cold of Antarctica.',
  },
  {
    id: 'q8',
    category: 'Biology',
    question: 'Which feature do all reptiles share?',
    options: [
      'Wings',
      'Scaly skin and cold-blooded metabolism',
      'Live births only',
      'Feathers',
    ],
    correctIndex: 1,
    explanation:
      'All reptiles are cold-blooded (ectothermic) and have scaly skin. They rely on the environment to regulate their body temperature.',
  },
  {
    id: 'q9',
    category: 'Taxonomy',
    question: 'To which scientific family does the lion belong?',
    options: ['Canidae', 'Felidae', 'Ursidae', 'Hominidae'],
    correctIndex: 1,
    explanation:
      'Lions belong to Felidae, the cat family. This includes tigers, leopards, cheetahs and domestic cats.',
  },
  {
    id: 'q10',
    category: 'Behavior',
    question: 'Which adaptation helps an owl fly almost silently?',
    options: [
      'Hollow bones',
      'Serrated feather edges',
      'Large eyes',
      'Two-toed feet',
    ],
    correctIndex: 1,
    explanation:
      'Serrated edges on owl flight feathers break up air turbulence, muffling the sound of their wings. This helps them ambush prey at night.',
  },
  {
    id: 'q11',
    category: 'Conservation',
    question: 'What is the main threat to polar bears today?',
    options: [
      'Hunting by wolves',
      'Loss of sea ice due to climate change',
      'Lack of food in rivers',
      'Invasive species',
    ],
    correctIndex: 1,
    explanation:
      'Polar bears depend on sea ice to hunt seals. As Arctic ice melts, they lose both their hunting grounds and breeding areas.',
  },
  {
    id: 'q12',
    category: 'Habitat',
    question: 'Which biome has permafrost (permanently frozen ground)?',
    options: ['Rainforest', 'Savanna', 'Tundra', 'Wetlands'],
    correctIndex: 2,
    explanation:
      'The tundra is defined in part by a layer of permanently frozen soil. When permafrost thaws, it can release large amounts of stored carbon.',
  },
  {
    id: 'q13',
    category: 'Biology',
    question: 'Which of these animals is an invertebrate?',
    options: ['Eagle', 'Octopus', 'Crocodile', 'Whale'],
    correctIndex: 1,
    explanation:
      'Octopuses have no backbone and belong to invertebrates. Eagles, crocodiles and whales all have spinal columns.',
  },
  {
    id: 'q14',
    category: 'Behavior',
    question: 'What is migration?',
    options: [
      'A long sleep during winter',
      'Seasonal movement between habitats',
      'Living on one territory year-round',
      'Changing color to blend in',
    ],
    correctIndex: 1,
    explanation:
      'Migration is the seasonal, often long-distance, movement between habitats. Arctic terns migrate from the Arctic to Antarctica every year.',
  },
  {
    id: 'q15',
    category: 'Taxonomy',
    question: 'What does the scientific name Panthera leo refer to?',
    options: ['Tiger', 'Leopard', 'Lion', 'Jaguar'],
    correctIndex: 2,
    explanation:
      'Panthera leo is the scientific name of the lion. All members of the Panthera genus (lion, tiger, leopard, jaguar, snow leopard) can roar.',
  },
  {
    id: 'q16',
    category: 'Conservation',
    question: 'Which international list ranks species by extinction risk?',
    options: ['UNESCO heritage list', 'IUCN Red List', 'CITES appendix', 'FIFA ranking'],
    correctIndex: 1,
    explanation:
      'The IUCN Red List is the world\u2019s most recognized inventory of the conservation status of species, covering tens of thousands of animals and plants.',
  },
  {
    id: 'q17',
    category: 'Biology',
    question: 'Which of these animals is warm-blooded?',
    options: ['Snake', 'Dolphin', 'Iguana', 'Python'],
    correctIndex: 1,
    explanation:
      'Dolphins are mammals and maintain a stable body temperature regardless of water temperature. Reptiles rely on external heat sources.',
  },
  {
    id: 'q18',
    category: 'Behavior',
    question: 'Why do flamingos stand on one leg?',
    options: [
      'To attract mates',
      'To conserve body heat',
      'To hunt fish',
      'Because of an injury',
    ],
    correctIndex: 1,
    explanation:
      'Standing on one leg reduces heat loss through the leg tucked against the body. Flamingos can hold the posture with almost no muscle effort.',
  },
  {
    id: 'q19',
    category: 'Habitat',
    question: 'Which ecosystem is famous for producing much of Earth\u2019s oxygen?',
    options: ['Deserts', 'Oceans', 'Tundra', 'Mountains'],
    correctIndex: 1,
    explanation:
      'Marine phytoplankton in the oceans produce over half of the oxygen we breathe \u2014 even more than all the forests combined.',
  },
  {
    id: 'q20',
    category: 'Biology',
    question: 'What is a keystone species?',
    options: [
      'The most common species in an area',
      'A species that has a disproportionately large effect on its ecosystem',
      'A species that is extinct',
      'A migratory species',
    ],
    correctIndex: 1,
    explanation:
      'A keystone species has a critical role in holding an ecosystem together. Removing it can cause dramatic changes, as seen when wolves were lost from Yellowstone.',
  },
  {
    id: 'q21',
    category: 'Conservation',
    question: 'What does deforestation mean?',
    options: [
      'Planting new trees',
      'The clearing or loss of forests',
      'A type of ecosystem',
      'An international policy',
    ],
    correctIndex: 1,
    explanation:
      'Deforestation is the removal of forests, usually for agriculture, logging or development. It is one of the biggest drivers of biodiversity loss.',
  },
  {
    id: 'q22',
    category: 'Behavior',
    question: 'Which of these is an example of camouflage?',
    options: [
      'Bright peacock tail',
      'Chameleon changing color to match the branch',
      'Lion roaring at dawn',
      'Elephant rumbling over long distances',
    ],
    correctIndex: 1,
    explanation:
      'Camouflage helps animals avoid being seen. Chameleons can change color partly to hide, though more often to communicate or control temperature.',
  },
  {
    id: 'q23',
    category: 'Taxonomy',
    question: 'Which class do birds belong to?',
    options: ['Mammalia', 'Reptilia', 'Aves', 'Amphibia'],
    correctIndex: 2,
    explanation:
      'Birds form the class Aves. Despite having scaled legs, they are not reptiles, although they share a common evolutionary ancestor with them.',
  },
  {
    id: 'q24',
    category: 'Biology',
    question: 'Which of these animals uses a trunk made mostly of muscle?',
    options: ['Elephant', 'Horse', 'Wolf', 'Bear'],
    correctIndex: 0,
    explanation:
      'An elephant\u2019s trunk has around 40,000 muscles and is used for smelling, drinking, grasping and communication.',
  },
  {
    id: 'q25',
    category: 'Habitat',
    question: 'Which biome receives the least precipitation each year?',
    options: ['Rainforest', 'Tundra', 'Desert', 'Wetlands'],
    correctIndex: 2,
    explanation:
      'Deserts are defined as ecosystems with less than 250 mm of precipitation a year. Tundras have low precipitation too, but deserts are the driest.',
  },
];

export const getQuizQuestionById = (id: string) =>
  QUIZ_QUESTIONS.find(q => q.id === id);
