// Verified starting worlds. Characters and scenes are fictional.
const LEGACY_WORLDS = [
  {
    "id": "alexandria",
    "label": "Alexandria, Ptolemaic Egypt",
    "era": "Ancient world",
    "year": -250,
    "country": "Egypt",
    "region": "Africa",
    "context": "By 250 BCE, Alexandria was a Mediterranean port city on Egypt’s northwestern Delta coast, founded under Alexander and part of the Ptolemaic kingdom established in 305 BCE. The kingdom’s ruling culture was Hellenistic, while Egyptian traditions remained strong; Greek and Egyptian languages and artistic practices coexisted across the country. Trade and agriculture were important to Egypt’s economy.",
    "source": {
      "title": "Egypt in the Ptolemaic Period",
      "url": "https://www.metmuseum.org/essays/egypt-in-the-ptolemaic-period"
    },
    "occupations": [
      "market seller",
      "weaver",
      "scribe",
      "boat worker"
    ],
    "givenNames": [
      "Isis",
      "Berenike",
      "Arsinoe",
      "Cleopatra",
      "Ptolemy",
      "Demetrios",
      "Harnefer",
      "Harkhebit"
    ],
    "familyNames": [
      "Padikhonsu",
      "Isetempermes",
      "Paheb",
      "Takerheb"
    ],
    "place": "A busy neighborhood market street with stalls for grain, linen, pottery, and everyday goods.",
    "learningPlace": "A local temple-associated learning room where a teacher helps learners practice reading, counting, and keeping records.",
    "supportPlace": "A shaded shared courtyard where neighbors can meet, talk, and rest.",
    "hazard": "Coastal winds can blow grit into eyes and disrupt small boats and outdoor work.",
    "food": "Lentils, a nourishing pulse that can be cooked into a filling meal.",
    "nature": "Reeds and waterbirds along nearby Nile Delta wetlands.",
    "theme": "ancient",
    "accent": "#8B7355"
  },
  {
    "id": "rome",
    "label": "Rome, Roman Empire",
    "era": "Classical world",
    "year": 120,
    "country": "Italy",
    "region": "Europe",
    "context": "In AD 120, Rome was the center of an empire established in 27 BCE after the Roman Republic ended. The city remained the heart of an imperial state. Daily life within the capital varied with people’s circumstances and work, rather than following one uniform experience.",
    "source": {
      "title": "Roman Empire",
      "url": "https://www.britannica.com/place/Roman-Empire"
    },
    "occupations": [
      "Baker",
      "Potter",
      "Market trader",
      "Textile worker"
    ],
    "givenNames": [
      "Marcus",
      "Julia",
      "Lucius",
      "Livia",
      "Gaius",
      "Claudia",
      "Titus",
      "Flavia"
    ],
    "familyNames": [
      "Aurelius",
      "Julius",
      "Cornelius",
      "Flavius"
    ],
    "place": "A busy residential neighborhood with small workshops and a local market among ordinary streets, without a named landmark.",
    "learningPlace": "A modest room where a local teacher offers instruction to a small group.",
    "supportPlace": "A shared courtyard where neighbors can gather and talk.",
    "hazard": "Summer heat and limited shade can make outdoor work tiring.",
    "food": "Lentils",
    "nature": "Olive groves in the surrounding Mediterranean landscape",
    "theme": "ancient",
    "accent": "#8B6F47"
  },
  {
    "id": "kyoto",
    "label": "Kyoto, Japan",
    "era": "Heian period",
    "year": 1000,
    "country": "Japan",
    "region": "Asia",
    "context": "In 1000, Heian-kyō (present-day Kyoto) was Japan’s imperial capital, moved there from Nara in 794. Heian court life was shaped by aristocratic culture and a pursuit of aesthetic refinement, encouraging developments in art and literature. Across the era, political and economic power increasingly extended beyond the emperor and central state to aristocratic families and Buddhist institutions.",
    "source": {
      "title": "Heian period",
      "url": "https://www.britannica.com/event/Heian-period"
    },
    "occupations": [
      "rice grower",
      "weaver or dyer",
      "potter",
      "market seller"
    ],
    "givenNames": [
      "Aki",
      "Haru",
      "Kiyo",
      "Nao",
      "Fumi",
      "Sada",
      "Tada",
      "Yori"
    ],
    "familyNames": [
      "Abe",
      "Ono",
      "Kiyohara",
      "Tachibana"
    ],
    "place": "A fictional neighborhood market lane with timber-fronted workshops, household gardens, and stalls near the capital's avenues.",
    "learningPlace": "A household learning room for brush practice, reading, and recitation.",
    "supportPlace": "A shared courtyard where neighbors gather for conversation, food, and practical help.",
    "hazard": "Seasonal flooding after heavy rains.",
    "food": "Rice.",
    "nature": "Woodland on the hills around the Kyoto basin.",
    "theme": "ancient",
    "accent": "#8A7054"
  },
  {
    "id": "timbuktu",
    "label": "Timbuktu, Mali Empire",
    "era": "Medieval world",
    "year": 1400,
    "country": "Mali (modern-day)",
    "region": "Africa",
    "context": "Around 1400, Timbuktu was a settlement on the southern edge of the Sahara, about 13 km north of the Niger River. Incorporated into the Mali Empire in the late 13th or early 14th century, it had grown into a trading post on trans-Saharan routes and a center of Islamic culture, with gold and salt among the goods traded.",
    "source": {
      "title": "Timbuktu | History, Map, Population, & Facts",
      "url": "https://www.britannica.com/place/Timbuktu-Mali"
    },
    "occupations": [
      "market trader",
      "potter",
      "dyer",
      "manuscript copyist"
    ],
    "givenNames": [
      "Awa",
      "Fatima",
      "Kadi",
      "Mariama",
      "Ahmad",
      "Boubacar",
      "Musa",
      "Sidi"
    ],
    "familyNames": [
      "Cissé",
      "Diarra",
      "Konaté",
      "Traoré"
    ],
    "place": "A neighborhood of compact earthen homes and shaded stalls along busy market lanes.",
    "learningPlace": "A mosque school or scholar's courtyard where learners study recitation, writing, and texts.",
    "supportPlace": "A shared courtyard where neighbors gather, talk, and offer practical help.",
    "hazard": "Seasonal heat and dry, dust-laden winds.",
    "food": "Millet porridge",
    "nature": "Sahelian thorn scrub",
    "theme": "medieval",
    "accent": "#8A6A4F"
  },
  {
    "id": "florence",
    "label": "Florence, Italy",
    "era": "Renaissance",
    "year": 1505,
    "country": "Italy",
    "region": "Europe",
    "context": "By 1505, Florence was a major Tuscan city shaped by commerce, banking, and artistic and intellectual patronage. Wealthy merchants and bankers had long influenced civic life and supported the cultural flowering now called the Renaissance. Since the Medici were expelled in 1494, Florence had been a republic, though wider Italian power struggles constrained its political autonomy.",
    "source": {
      "title": "Florence: History",
      "url": "https://www.britannica.com/place/Florence/History"
    },
    "occupations": [
      "cloth worker",
      "market seller",
      "dyer",
      "book copyist"
    ],
    "givenNames": [
      "Luca",
      "Matteo",
      "Giovanni",
      "Piero",
      "Caterina",
      "Lucia",
      "Maddalena",
      "Alessandra"
    ],
    "familyNames": [
      "Rossi",
      "Bardi",
      "Strozzi",
      "Ricci"
    ],
    "place": "A lively neighborhood lane lined with small workshops and market stalls, where residents trade cloth, food, and everyday goods.",
    "learningPlace": "A household workshop where learners practice reading, arithmetic, and a craft with a knowledgeable family member or tutor.",
    "supportPlace": "A parish courtyard where neighbors gather to talk, share practical help, and exchange news.",
    "hazard": "Seasonal high water from the Arno can flood low-lying streets and disrupt travel and trade.",
    "food": "Tuscan beans",
    "nature": "Olive groves on the surrounding hills",
    "theme": "renaissance",
    "accent": "#8A6F52"
  },
  {
    "id": "paris",
    "label": "Paris, France",
    "era": "Enlightenment",
    "year": 1785,
    "country": "France",
    "region": "Europe",
    "context": "Paris in 1785 was part of a French setting shaped by the late-eighteenth-century Enlightenment, a European intellectual movement with strong emphasis on France. Its advocates celebrated reason as a way to understand the world and improve human life, while subjecting received ideas to examination. Knowledge, freedom, and happiness were among its stated aims.",
    "source": {
      "title": "Enlightenment | Definition, Summary, Ideas, Meaning, History, Philosophers, & Facts",
      "url": "https://www.britannica.com/event/Enlightenment-European-history"
    },
    "occupations": [
      "Market seller",
      "Seamstress or tailor",
      "Baker",
      "Printer's assistant"
    ],
    "givenNames": [
      "Marie",
      "Anne",
      "Jeanne",
      "Louise",
      "Jean",
      "Pierre",
      "Jacques",
      "Louis"
    ],
    "familyNames": [
      "Martin",
      "Bernard",
      "Lefèvre",
      "Moreau"
    ],
    "place": "A busy neighborhood market street with stalls, workshops, and nearby homes.",
    "learningPlace": "A small lesson room where a tutor teaches reading and arithmetic.",
    "supportPlace": "A neighborhood gathering room where residents share news and practical help.",
    "hazard": "Smoke and soot from household hearths and workshops.",
    "food": "Lentils",
    "nature": "Willow trees along the Seine riverbanks",
    "theme": "modern",
    "accent": "#8A6F52"
  },
  {
    "id": "manchester",
    "label": "Manchester, England",
    "era": "Industrial Revolution",
    "year": 1840,
    "country": "England",
    "region": "Europe",
    "context": "By 1840, Manchester had expanded rapidly around its cotton industry. Powered machinery and multistorey mills produced cloth for distant markets, linking the town to global manufacturing and trade. Industrial growth brought crowded streets and polluted air, while work and wealth were sharply unequal; cotton production also depended on enslaved labor on plantations overseas.",
    "source": {
      "title": "The world's first industrial city",
      "url": "https://www.scienceandindustrymuseum.org.uk/objects-and-stories/worlds-first-industrial-city"
    },
    "occupations": [
      "textile mill worker",
      "market seller",
      "seamstress or tailor",
      "carter"
    ],
    "givenNames": [
      "Mary",
      "Elizabeth",
      "Sarah",
      "Anne",
      "John",
      "William",
      "Thomas",
      "George"
    ],
    "familyNames": [
      "Smith",
      "Taylor",
      "Wilson",
      "Brown"
    ],
    "place": "A busy working neighborhood of small shops, market lanes, homes, and nearby cotton mills.",
    "learningPlace": "A local charity school or small reading room.",
    "supportPlace": "A neighborhood mutual-aid society meeting room.",
    "hazard": "Coal smoke and industrial pollution can make the air difficult to breathe.",
    "food": "Oat porridge, a filling and nourishing meal made from oats.",
    "nature": "Willows and water plants along the River Irwell.",
    "theme": "industrial",
    "accent": "#8B6F47"
  },
  {
    "id": "kolkata",
    "label": "Calcutta, British India",
    "era": "Interwar world",
    "year": 1930,
    "country": "India",
    "region": "Asia",
    "context": "By 1930, Calcutta was an established colonial city on the Hugli River, grown from a trading post into a major urban center in Bengal. Its early growth drew Indian merchants to the riverside settlement, while the East India Company’s commercial presence helped shape the city. The setting reflects a busy, diverse port-city environment, without suggesting one uniform life for its residents.",
    "source": {
      "title": "History of Kolkata",
      "url": "https://www.britannica.com/place/Kolkata/History"
    },
    "occupations": [
      "Market stallkeeper",
      "River-port cargo worker",
      "School tutor",
      "Clerk or bookkeeper"
    ],
    "givenNames": [
      "Anima",
      "Kamala",
      "Nirmal",
      "Haran",
      "Amina",
      "Salim",
      "Leela",
      "Suresh"
    ],
    "familyNames": [
      "Sen",
      "Das",
      "Ghosh",
      "Ali"
    ],
    "place": "A lively riverside market lane with small stalls, handcarts, and nearby homes, where people and goods pass between the streets and the river.",
    "learningPlace": "A neighborhood schoolroom with shared benches, slates, and a small lending shelf.",
    "supportPlace": "A shared courtyard where neighbors gather, exchange news, and help one another.",
    "hazard": "Seasonal monsoon downpours can flood low-lying lanes and disrupt travel.",
    "food": "Rice with lentils, a nourishing and locally plausible staple meal.",
    "nature": "The Hugli River's tidal banks and freshwater estuary ecosystem.",
    "theme": "modern",
    "accent": "#8A6F4E"
  },
  {
    "id": "montgomery",
    "label": "Montgomery, Alabama, United States",
    "era": "Civil Rights era",
    "year": 1955,
    "country": "United States",
    "region": "North America",
    "context": "In 1955, Montgomery was part of an Alabama society shaped by entrenched racial segregation. Black Alabamians had a long history of seeking civil rights, education, political power, and fair working and living conditions. Across the state, Black protest in the 1950s became more organized and directly challenged segregation, though daily experiences and opportunities varied widely.",
    "source": {
      "title": "Modern Civil Rights Movement in Alabama - Encyclopedia of Alabama",
      "url": "https://encyclopediaofalabama.org/article/modern-civil-rights-movement-in-alabama/"
    },
    "occupations": [
      "Teacher",
      "Mechanic",
      "Seamstress or tailor",
      "Shopkeeper"
    ],
    "givenNames": [
      "James",
      "Robert",
      "William",
      "John",
      "Mary",
      "Sarah",
      "Dorothy",
      "Louise"
    ],
    "familyNames": [
      "Johnson",
      "Williams",
      "Carter",
      "Davis"
    ],
    "place": "A residential neighborhood with modest homes, shaded porches, and a small everyday market among local shops.",
    "learningPlace": "A neighborhood school classroom",
    "supportPlace": "A community hall for neighborhood gatherings",
    "hazard": "Hot, humid summer weather",
    "food": "Sweet potatoes",
    "nature": "Hardwood bottomland along the Alabama River",
    "theme": "modern",
    "accent": "#8A7658"
  },
  {
    "id": "lagos",
    "label": "Lagos, Nigeria",
    "era": "Independence era",
    "year": 1960,
    "country": "Nigeria",
    "region": "Africa",
    "context": "At independence in 1960, Lagos became the capital of independent Nigeria. The coastal city stood on and around Lagos Island in a low-lying landscape of islands, sandbars, and lagoons beside the Bight of Benin. Its port, road and rail links, and central commercial and administrative districts connected it to wider regional and national exchange.",
    "source": {
      "title": "Lagos | Nigeria, City, Population, & History",
      "url": "https://www.britannica.com/place/Lagos-Nigeria"
    },
    "occupations": [
      "market trader",
      "tailor",
      "dockside clerk",
      "teacher"
    ],
    "givenNames": [
      "Akin",
      "Tunde",
      "Chukwu",
      "Musa",
      "Sade",
      "Funmi",
      "Amina",
      "Ngozi"
    ],
    "familyNames": [
      "Ajayi",
      "Okafor",
      "Bello",
      "Adeyemi"
    ],
    "place": "A busy market lane among homes and workshops, where vendors trade produce, cloth, and household goods.",
    "learningPlace": "A neighborhood primary school with a classroom, slate boards, and shared readers.",
    "supportPlace": "A shaded community meeting yard where neighbors gather to share news, advice, and practical help.",
    "hazard": "High tides and heavy rain can leave low-lying paths waterlogged.",
    "food": "Boiled cassava",
    "nature": "Lagoon mangroves",
    "theme": "modern",
    "accent": "#8C7652"
  },
  {
    "id": "bangladesh",
    "label": "Coastal Bangladesh",
    "era": "Contemporary world",
    "year": 2020,
    "country": "Bangladesh",
    "region": "Asia",
    "context": "By 2020, Bangladesh was an independent South Asian country in the delta of the Padma and Jamuna rivers, with a coast on the Bay of Bengal. Its history includes centuries of rule by different kingdoms and empires, British colonial rule, and its emergence as an independent state in 1971. Agriculture, including rice cultivation, remained important alongside textile manufacturing.",
    "source": {
      "title": "Bangladesh",
      "url": "https://www.britannica.com/place/Bangladesh"
    },
    "occupations": [
      "small-shop owner",
      "fisher",
      "boat repairer",
      "schoolteacher"
    ],
    "givenNames": [
      "Amina",
      "Farida",
      "Shila",
      "Nila",
      "Rafiq",
      "Hasan",
      "Arif",
      "Karim"
    ],
    "familyNames": [
      "Rahman",
      "Ahmed",
      "Das",
      "Sarker"
    ],
    "place": "A low-lying coastal neighborhood of homes and small shops beside a tidal canal, with a lively local market.",
    "learningPlace": "A local primary school with a shared classroom for community lessons.",
    "supportPlace": "A shared community hall where neighbors gather and exchange practical help.",
    "hazard": "Cyclone-driven storm surges and coastal flooding.",
    "food": "Rice, a locally important staple crop.",
    "nature": "Mangrove forest threaded with tidal creeks.",
    "theme": "modern",
    "accent": "#8B6F47"
  },
  {
    "id": "saopaulo",
    "label": "São Paulo, Brazil",
    "era": "Contemporary world",
    "year": 2020,
    "country": "Brazil",
    "region": "South America",
    "context": "Founded in 1554 on Brazil’s southeastern plateau, São Paulo grew slowly for centuries. Coffee production in the late nineteenth century brought economic expansion and migration from abroad and within Brazil. Early twentieth-century industrialization accelerated its growth. By 2020, it was a large, diverse metropolis and a major center of industry, finance, commerce, and transport.",
    "source": {
      "title": "São Paulo | History, Population, Pronunciation, & Facts",
      "url": "https://www.britannica.com/place/Sao-Paulo-Brazil"
    },
    "occupations": [
      "Market vendor",
      "Teacher",
      "Tailor",
      "Bus mechanic"
    ],
    "givenNames": [
      "Ana",
      "Beatriz",
      "Camila",
      "Maria",
      "João",
      "Lucas",
      "Mateus",
      "Rafael"
    ],
    "familyNames": [
      "Silva",
      "Santos",
      "Oliveira",
      "Souza"
    ],
    "place": "A lively neighborhood street with produce stalls, small shops, apartment buildings, and pedestrians going about daily errands.",
    "learningPlace": "A neighborhood public school with classrooms and a shared courtyard.",
    "supportPlace": "A local community association hall where neighbors gather for conversation and mutual aid.",
    "hazard": "Heavy seasonal rain can cause street flooding and make travel difficult.",
    "food": "Well-cooked beans, a nutritious and familiar staple in Brazilian meals.",
    "nature": "Native Atlantic Forest plants and birds in urban green spaces.",
    "theme": "modern",
    "accent": "#8A6F52"
  }
];

if (typeof module !== "undefined" && module.exports) module.exports = LEGACY_WORLDS;
