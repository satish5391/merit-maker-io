export interface PyqQuestion {
  id: number;
  subject: "General English" | "India GK" | "J&K GK" | "Numerical & Reasoning" | "Computers";
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}
export const JKP_CONSTABLE_2024_PYQS: PyqQuestion[] = [
  {
    id: 1,
    subject: "General English",
    question: "Fill in the blank using suitable articles. When no article is required, select no article among the given options. John decided to enroll in ___ MBA program at ___ University to enhance his business skills.",
    options: ["an, the", "No article, the", "an, a", "No article, a"],
    correctIndex: 2,
    explanation: "'MBA' starts with a vowel sound ('em'), taking 'an', while 'University' begins with a consonant 'yu' sound, taking 'a'."
  },
  {
    id: 2,
    subject: "General English",
    question: "Fill in the blank using suitable articles. When no article is required, select no article among the given options. I work at ___ company in New York. ___ company is called Global Tech Solutions.",
    options: ["a, the", "the, the", "a, No article", "No article, the"],
    correctIndex: 0,
    explanation: "Use 'a' when introducing a singular countable noun ('a company') for the first time, and 'The' when referring back to it."
  },
  {
    id: 3,
    subject: "General English",
    question: "Pick out the adverb clause in the below sentence. Although it was raining, they continued their hike.",
    options: ["it was raining", "they continued their hike", "Although it was raining", "continued their hike"],
    correctIndex: 2,
    explanation: "'Although it was raining' is a subordinate adverb clause of concession modifying the main verb 'continued'."
  },
  {
    id: 4,
    subject: "General English",
    question: "Pick out the independent clause in the below sentence. You need to complete your homework and then you can watch your favorite show.",
    options: ["you need to complete your homework", "then you can watch your favorite show", "you can watch your favorite show", "Both A and C"],
    correctIndex: 3,
    explanation: "Both 'you need to complete your homework' and 'you can watch your favorite show' can stand alone as independent clauses."
  },
  {
    id: 5,
    subject: "General English",
    question: "Which of the following sentence has a possessive pronoun?",
    options: [
      "The team members frequently encourage each other during practice",
      "There was a period when I experienced great joy.",
      "That cat in the yard belongs to her.",
      "I will be returning home this evening."
    ],
    correctIndex: 2,
    explanation: "In standard exam classification here, 'her' indicates possession/belonging for the cat."
  },
  {
    id: 6,
    subject: "General English",
    question: "What is the type of pronouns of underlined words in the below sentence: \"Did you do it yourself?\"",
    options: [
      "Personal pronoun, Reflexive pronoun",
      "Personal pronoun, Personal pronoun",
      "Interrogative pronoun, Reflexive Pronoun",
      "Interrogative pronoun, Demonstrative pronoun"
    ],
    correctIndex: 0,
    explanation: "'You' is a personal pronoun acting as the subject, and 'yourself' is a reflexive pronoun referring back to 'you'."
  },
  {
    id: 7,
    subject: "General English",
    question: "Choose the correct homophone to complete the sentence. The artist mixed various colors to achieve the perfect ___ for her painting.",
    options: ["Hew", "Heu", "Hue", "Hewe"],
    correctIndex: 2,
    explanation: "'Hue' means a color or shade, which fits the context of an artist mixing paints."
  },
  {
    id: 8,
    subject: "General English",
    question: "Choose the correct homophone to complete the sentence: The blacksmith shaped the malleable ___ with precision, while the apprentice demonstrated his ___ by tirelessly working late into the night.",
    options: ["metal, mettle", "mettle, mettle", "metal, metal", "mettle, metal"],
    correctIndex: 0,
    explanation: "'Metal' refers to a material like iron or steel, whereas 'mettle' means courage, stamina, and resilience."
  },
  {
    id: 9,
    subject: "General English",
    question: "Match the homonyms with their meanings: i. Stalk, ii. Ream, iii. Quarry, iv. Bark | 1. A site for mining stone, 2. A tree's outer layer composed of dead cells, 3. A kitchen utensil used to extract juice from citrus fruits, 4. Vertical stem or connecting part of a plant.",
    options: ["i-1, ii-2, iii-3, iv-4", "i-2, ii-1, iii-4, iv-3", "i-1, ii-2, iii-4, iv-3", "i-4, ii-3, iii-1, iv-2"],
    correctIndex: 3,
    explanation: "Stalk = plant stem (4); Ream = citrus juicer/reamer (3); Quarry = stone-mining site (1); Bark = outer tree layer (2)."
  },
  {
    id: 10,
    subject: "General English",
    question: "Find out the error part in the sentence: Yesterday, the wild animal destroyed (a)/ crops at a nascent stage (b)/ and cause huge losses (c)/ to the farmers (d).",
    options: ["Yesterday, The wild animal destroyed", "crops at a nascent stage", "and cause huge losses", "to the farmers"],
    correctIndex: 2,
    explanation: "The sentence is in the simple past tense ('Yesterday... destroyed'), so 'cause' must be 'caused'."
  },
  {
    id: 11,
    subject: "General English",
    question: "Find out the error part in the sentence: The government granted (a)/ financial assistance to small businesses (b)/ that get affected (c)/ by the recent natural disaster (d).",
    options: ["The government granted", "financial assistance to small businesses", "that get affected", "by the recent natural disaster"],
    correctIndex: 2,
    explanation: "Because the main verb 'granted' is in the past tense, 'that get affected' should be 'that got affected'."
  },
  {
    id: 12,
    subject: "General English",
    question: "Identify the sentence with correct punctuation marks.",
    options: [
      "\"I can't wait for the concert!\" she said, her eyes sparkling with excitement. It starts at 7 PM, so we should leave by 6:30 pm.",
      "\"I can't wait for the concert\" she said, her eyes sparkling with excitement. It starts at 7 PM so we should leave by 6:30 pm.",
      "I can't wait for the concert! she said, her eyes sparkling with excitement. It starts at 7 PM, so we should leave by 6:30 pm.",
      "\"I can't wait for the concert!\" she said her eyes sparkling with excitement. It starts at 7 PM, so we should leave by 6:30 pm."
    ],
    correctIndex: 0,
    explanation: "Option A properly encloses spoken dialogue in quotation marks, places a comma after 'said', and uses a comma before 'so'."
  },
  {
    id: 13,
    subject: "General English",
    question: "Identify the sentence with correct punctuation marks.",
    options: [
      "Are you coming to the party? he asked, raising an eyebrow.",
      "\"Are you coming to the party?\" he asked, raising an eyebrow.",
      "\"Are you coming to the party\" he asked; raising an eyebrow.",
      "Are you coming to the party? he asked raising an eyebrow."
    ],
    correctIndex: 1,
    explanation: "Direct questions inside speech keep the question mark inside the quotation marks followed by the reporting tag in lowercase."
  },
  {
    id: 14,
    subject: "General English",
    question: "Select the Synonym of the word: Quibble",
    options: ["Acquiesce", "Prevaricate", "Concur", "Reconciliation"],
    correctIndex: 1,
    explanation: "'Quibble' means to raise trivial objections or evade the point, making 'Prevaricate' the closest synonym."
  },
  {
    id: 15,
    subject: "General English",
    question: "Select the Synonym of the word: Tenacious",
    options: ["Apprehensive", "Staunch", "Timid", "Vacillating"],
    correctIndex: 1,
    explanation: "'Tenacious' means persistent and determined, which matches 'Staunch'."
  },
  {
    id: 16,
    subject: "General English",
    question: "Select the Antonym of the word: Occult",
    options: ["Cryptic", "Uncanny", "Enigmatic", "Fathomable"],
    correctIndex: 3,
    explanation: "'Occult' means hidden or mysterious; its opposite is 'Fathomable' (capable of being understood)."
  },
  {
    id: 17,
    subject: "General English",
    question: "Select the Antonym of the word: Guile",
    options: ["Trickery", "Deceit", "Candor", "Subterfuge"],
    correctIndex: 2,
    explanation: "'Guile' means sly deceit or cunning, whereas 'Candor' means honesty and openness."
  },
  {
    id: 18,
    subject: "General English",
    question: "Select the related word from the given options: Compassion : Empathy :: Arrogance : ?",
    options: ["Confidence", "Humility", "Pride", "Modesty"],
    correctIndex: 2,
    explanation: "Compassion is closely associated with Empathy, just as Arrogance is closely associated with Pride."
  },
  {
    id: 19,
    subject: "General English",
    question: "Select the related word from the given options: Adventure : Excitement :: Danger : ?",
    options: ["Valor", "Courage", "Fright", "Fortitude"],
    correctIndex: 2,
    explanation: "Adventure evokes Excitement, whereas Danger evokes Fright."
  },
  {
    id: 20,
    subject: "General English",
    question: "Which sentence expresses the correct meaning of the given idiom: Will O' the Wisp",
    options: [
      "An objective that is effortlessly within one's grasp, requiring minimal effort to achieve.",
      "A guiding principle that leads individuals towards clarity and success with precision.",
      "An illusory pursuit that is captivating but ultimately unattainable, often leads one astray.",
      "A steadfast and immovable challenge though difficult, remains fixed and conquerable with persistence."
    ],
    correctIndex: 2,
    explanation: "A 'Will-o'-the-wisp' refers to an elusive, deceptive goal that lures someone on but cannot be reached."
  },
  {
    id: 21,
    subject: "General English",
    question: "Which sentence expresses the correct meaning of the given idiom: Days of reckoning",
    options: [
      "A fleeting moment of uncertainty where outcomes are unpredictable and uncontrollable.",
      "A judgment period when past actions and decisions culminate in inevitable consequences.",
      "A reflection phase and introspection leading to self-discovery, without external consequences.",
      "A symbolic milestone denoting the completion of a long-term goal with success."
    ],
    correctIndex: 1,
    explanation: "'Days of reckoning' refers to a time when past actions must be answered for and judged."
  },
  {
    id: 22,
    subject: "General English",
    question: "Fill in the blanks with suitable phrasal verbs: He has been in the hospital for several days, but the doctors are hopeful that he will ___.",
    options: ["come out", "pull through", "go out", "pull out"],
    correctIndex: 1,
    explanation: "'Pull through' is a phrasal verb meaning to recover from a serious illness or injury."
  },
  {
    id: 23,
    subject: "General English",
    question: "Fill in the blanks with suitable phrasal verbs: Maya always felt that people ___ her because of her unconventional career choice.",
    options: ["look down upon", "fall through", "fall back on", "look down"],
    correctIndex: 0,
    explanation: "'Look down upon' means to regard someone as inferior."
  },
  {
    id: 24,
    subject: "General English",
    question: "Fill in the blanks with appropriate prepositions: As they navigated through the dense forest, they stumbled ___ an ancient ruin that was hidden beneath the overgrown vegetation.",
    options: ["towards", "upon", "under", "around"],
    correctIndex: 1,
    explanation: "'Stumbled upon' means to discover or come across something unexpectedly."
  },
  {
    id: 25,
    subject: "General English",
    question: "Fill in the blanks with appropriate prepositions: She walked ___ the bustling market, taking in the vibrant colors and enticing scents of fresh produce and spices.",
    options: ["in", "upon", "through", "inside"],
    correctIndex: 2,
    explanation: "'Walked through' indicates moving from one side of an open or crowded space (a market) to the other."
  },
  {
    id: 26,
    subject: "India GK",
    question: "India became a Republic on",
    options: ["15th August 1947", "26th January 1950", "15th August 1950", "26th January 1947"],
    correctIndex: 1,
    explanation: "The Constitution of India came into effect on 26th January 1950, establishing India as a Republic."
  },
  {
    id: 27,
    subject: "India GK",
    question: "Which country won first Football World Cup?",
    options: ["America", "Africa", "Uruguay", "Japan"],
    correctIndex: 2,
    explanation: "Uruguay hosted and won the inaugural FIFA World Cup in 1930, defeating Argentina 4–2 in the final."
  },
  {
    id: 28,
    subject: "India GK",
    question: "Who was the first Home Minister of India?",
    options: ["Dr S. Radhakrishnan", "Lal Bahadur Shastri", "Dr. Rajendra Prasad", "Sardar Vallabhbhai Patel"],
    correctIndex: 3,
    explanation: "Sardar Vallabhbhai Patel served as India's first Deputy Prime Minister and first Home Minister."
  },
  {
    id: 29,
    subject: "India GK",
    question: "The Indian to beat the computers in mathematical wizardry is",
    options: ["Ramanujam", "Rina Panigrahi", "Raja Ramanna", "Shakuntala Devi"],
    correctIndex: 3,
    explanation: "Shakuntala Devi, known as the 'Human Computer', famously beat high-speed computers in complex mental calculations."
  },
  {
    id: 30,
    subject: "India GK",
    question: "The first newspaper published in India was",
    options: ["The Hindu", "The Amrita Bazar Patrika", "The Bengal Gazette", "The Times of India"],
    correctIndex: 2,
    explanation: "Hicky's Bengal Gazette, launched in Calcutta in 1780 by James Augustus Hicky, was India's first newspaper."
  },
  {
    id: 31,
    subject: "India GK",
    question: "Who has written the book 'My Frozen Turbulence in Kashmir'?",
    options: ["Anees Jung", "Jagmohan", "M. J. Akbar", "Nissim Ezekiel"],
    correctIndex: 1,
    explanation: "'My Frozen Turbulence in Kashmir' was written by Jagmohan, former Governor of Jammu & Kashmir."
  },
  {
    id: 32,
    subject: "India GK",
    question: "Which city is known as 'Electronic City of India'?",
    options: ["Mumbai", "Hyderabad", "Delhi", "Bangalore"],
    correctIndex: 3,
    explanation: "Bangalore (Bengaluru) is widely known as the 'Electronic City of India' and the country's IT hub."
  },
  {
    id: 33,
    subject: "India GK",
    question: "Bodo language is spoken mainly in which state of India?",
    options: ["Assam", "Jharkhand", "Himachal Pradesh", "Karnataka"],
    correctIndex: 0,
    explanation: "Bodo is a Sino-Tibetan language spoken predominantly in Assam and is listed in the Eighth Schedule."
  },
  {
    id: 34,
    subject: "India GK",
    question: "What is the capital of Indian Union Territory Lakshadweep?",
    options: ["Kavaratti", "Delhi", "Port Blair", "Pondicherry"],
    correctIndex: 0,
    explanation: "Kavaratti is the capital of the Union Territory of Lakshadweep."
  },
  {
    id: 35,
    subject: "India GK",
    question: "What is the name of the UN body that settles legal disputes between member states?",
    options: ["General Assembly", "Security Council", "International Court of Justice", "Human Rights Council"],
    correctIndex: 2,
    explanation: "The International Court of Justice (ICJ), based in The Hague, settles legal disputes between UN member states."
  },
  {
    id: 36,
    subject: "India GK",
    question: "Which of the following country is not the member of the SAARC?",
    options: ["Myanmar", "Bhutan", "Nepal", "Maldives"],
    correctIndex: 0,
    explanation: "Myanmar is a member of ASEAN and BIMSTEC, not SAARC."
  },
  {
    id: 37,
    subject: "India GK",
    question: "Vitamin B Complex consists of how many vitamins?",
    options: ["6", "8", "7", "5"],
    correctIndex: 1,
    explanation: "The Vitamin B Complex comprises 8 water-soluble vitamins: B1, B2, B3, B5, B6, B7, B9, and B12."
  },
  {
    id: 38,
    subject: "India GK",
    question: "Who was the first Indian to receive the Nobel Prize?",
    options: ["Mother Teresa", "C. V. Raman", "Rabindranath Tagore", "Sarojini Naidu"],
    correctIndex: 2,
    explanation: "Rabindranath Tagore became the first Indian (and first non-European) to win the Nobel Prize in 1913 for Literature."
  },
  {
    id: 39,
    subject: "India GK",
    question: "Who is often considered the \"Father of Indian Cinema\"?",
    options: ["Satyajit Ray", "Raj Kapoor", "Dadasaheb Phalke", "Bimal Roy"],
    correctIndex: 2,
    explanation: "Dadasaheb Phalke, who directed India's first full-length feature film 'Raja Harishchandra' (1913), is the Father of Indian Cinema."
  },
  {
    id: 40,
    subject: "India GK",
    question: "What is the title of the autobiography of Major Dhyanchand?",
    options: ["Goal", "Hockey Days", "Hockey - My Life", "Me & My Hockey"],
    correctIndex: 0,
    explanation: "'Goal!' is the autobiography of Indian hockey legend Major Dhyan Chand."
  },
  {
    id: 41,
    subject: "India GK",
    question: "Petrology is the study of",
    options: ["Land", "Mineral", "Rock", "Soil"],
    correctIndex: 2,
    explanation: "Petrology is the branch of geology that studies rocks and the conditions under which they form."
  },
  {
    id: 42,
    subject: "India GK",
    question: "The right to move freely throughout the territory of India comes under which Article of the Indian Constitution?",
    options: ["Article 11", "Article 13", "Article 19", "Article 22"],
    correctIndex: 2,
    explanation: "Article 19(1)(d) of the Indian Constitution guarantees citizens the right to move freely throughout the territory of India."
  },
  {
    id: 43,
    subject: "India GK",
    question: "The first woman Governor of a state in free India was",
    options: ["Indira Gandhi", "Vijaya Laxmi Pandit", "Sarojini Naidu", "Sucheta Kripalani"],
    correctIndex: 2,
    explanation: "Sarojini Naidu became the first woman Governor of an Indian state (United Provinces) after independence."
  },
  {
    id: 44,
    subject: "India GK",
    question: "What is a Junta?",
    options: [
      "Descendant of monarchs who are ineligible to rule",
      "Collection of experts who advise the government",
      "Military group that takes control of the government",
      "Elected civilians who advise a monarchy"
    ],
    correctIndex: 2,
    explanation: "A junta is a military or political group that rules a country after taking power by force."
  },
  {
    id: 45,
    subject: "India GK",
    question: "Gipmochi mountain lies between China, Bhutan and the Indian state of:",
    options: ["Manipur", "Assam", "Sikkim", "Arunachal Pradesh"],
    correctIndex: 2,
    explanation: "Mount Gipmochi (Gyemo Chen) lies at the tri-junction of China (Tibet), Bhutan, and the Indian state of Sikkim."
  },
  {
    id: 46,
    subject: "India GK",
    question: "The fertile land between two rivers is called",
    options: ["Drainage basin", "Watershed", "Doab", "Lowland or terrain"],
    correctIndex: 2,
    explanation: "A 'Doab' (literally 'two waters') is a tract of fertile alluvial land lying between two converging rivers."
  },
  {
    id: 47,
    subject: "India GK",
    question: "Which territory has banned popular apps like WhatsApp, WeChat, and Google Drive from government computers due to cybersecurity concerns?",
    options: ["Singapore", "Hong Kong", "Taiwan", "Macau"],
    correctIndex: 1,
    explanation: "In October 2024, Hong Kong restricted government employees from using WhatsApp, WeChat, and Google Drive on office computers."
  },
  {
    id: 48,
    subject: "India GK",
    question: "Where is Central Agriculture University situated?",
    options: ["Manipur", "West Bengal", "Andhra Pradesh", "Uttar Pradesh"],
    correctIndex: 0,
    explanation: "Central Agricultural University (CAU) is headquartered in Imphal, Manipur."
  },
  {
    id: 49,
    subject: "India GK",
    question: "In 2020, which state initiated the 'Ashirwad Scheme' to extend financial support for a daughter's marriage who belongs to a lower income?",
    options: ["Uttar Pradesh", "Bihar", "Punjab", "Rajasthan"],
    correctIndex: 2,
    explanation: "Punjab operates the Ashirwad Scheme (formerly Shagun Scheme) providing marriage financial aid to low-income families."
  },
  {
    id: 50,
    subject: "India GK",
    question: "Government strategy regarding exporters and importers is called",
    options: ["Commercial policy", "Monetary policy", "Fiscal policy", "Finance policy"],
    correctIndex: 0,
    explanation: "Commercial policy (trade policy) governs a country's regulations, tariffs, and strategy for exports and imports."
  },
  {
    id: 51,
    subject: "J&K GK",
    question: "Which of the following rivers are allocated to India for exclusive use under the Indus Water Treaty?",
    options: ["Chenab, Indus, Jhelum", "Ravi, Sutlej, Beas", "Ravi, Chenab, Jhelum", "Indus, Beas, Sutlej"],
    correctIndex: 1,
    explanation: "Under the 1960 Indus Waters Treaty, the three eastern rivers—Ravi, Beas, and Sutlej—were allocated to India for unrestricted use."
  },
  {
    id: 52,
    subject: "J&K GK",
    question: "Ratle Hydroelectric Power Corporation is a joint venture between which two entities?",
    options: ["NHPC and NTPC", "NHPC and JKSPDC", "NTPC and JKSPDC", "NHPC and BHEL"],
    correctIndex: 1,
    explanation: "Ratle Hydroelectric Power Corporation Limited is a joint venture between NHPC and JKSPDC for the 850 MW Chenab project."
  },
  {
    id: 53,
    subject: "J&K GK",
    question: "Consider the following statements: I) Srinagar has become the fourth Indian city to be recognised as a 'World Craft City' by the World Craft Council (WCC). II) Jaipur, Malappuram and Hyderabad are the other Indian cities that have previously been recognised as World Craft Cities. Choose the correct option.",
    options: ["Only I is correct", "Only II is correct", "Both I and II are correct", "Neither I nor II is correct"],
    correctIndex: 2,
    explanation: "Srinagar became the fourth Indian city recognized as a World Craft City by the WCC after Jaipur, Malappuram, and Hyderabad."
  },
  {
    id: 54,
    subject: "J&K GK",
    question: "Arrange the following events in chronological order: i. Jammu and Kashmir Reorganisation Act 2019. ii. Sadar-i-Riyasat re-designated as Governor. iii. Constitution of Jammu and Kashmir adopted. iv. Article 370 grants special status to Jammu and Kashmir.",
    options: ["iv, iii, ii, i", "iii, ii, iv, i", "iii, iv, ii, i", "ii, iii, iv, i"],
    correctIndex: 0,
    explanation: "Chronological order: Article 370 (1949/50) -> J&K Constitution adopted (1956) -> Governor title (1965) -> Reorganisation Act (2019)."
  },
  {
    id: 55,
    subject: "J&K GK",
    question: "Consider the following statements: I) Shri Raghunathji Mandir, Jammu is one of the largest temple complexes in Northern India. II) The temple was built in 1857 by Maharaja Hari Singh. Choose the correct option.",
    options: ["Only I is correct", "Only II is correct", "Both I and II are correct", "Neither I nor II is correct"],
    correctIndex: 0,
    explanation: "Statement I is correct. Statement II is incorrect because the temple was started by Maharaja Gulab Singh and completed by Maharaja Ranbir Singh."
  },
  {
    id: 56,
    subject: "J&K GK",
    question: "In which months is Jhiri Mela celebrated each year?",
    options: ["January-February", "March-April", "October-November", "December-January"],
    correctIndex: 2,
    explanation: "Jhiri Mela is held annually in October–November (Kartik Purnima) at Jhiri village near Jammu in memory of Baba Jitto."
  },
  {
    id: 57,
    subject: "J&K GK",
    question: "What is the local Kashmiri term for saffron, a cash crop?",
    options: ["Kapus/Kaapus", "Tael/Taal", "Koung/Kong", "Dhan/Dhaan"],
    correctIndex: 2,
    explanation: "Saffron is locally called 'Koung' (or Kong) in Kashmiri and is primarily cultivated in the Pampore karewas."
  },
  {
    id: 58,
    subject: "J&K GK",
    question: "Who became the first Chief Minister of Jammu and Kashmir after the title change from Prime Minister?",
    options: ["Ghulam Mohammad Sadiq", "Sheikh Mohammad Abdullah", "Bakshi Ghulam Mohammad", "Karan Singh"],
    correctIndex: 0,
    explanation: "Ghulam Mohammad Sadiq became the first Chief Minister of J&K in 1965 when the titles Sadr-i-Riyasat and Prime Minister were replaced."
  },
  {
    id: 59,
    subject: "J&K GK",
    question: "Consider the following statements: I) The Banihal Qazigund Tunnel renamed as Shyama Prasad Mukherjee Tunnel. II) It is India's longest transportation railway tunnel measuring 11.2 km long. Choose the correct option.",
    options: ["Only I is correct", "Only II is correct", "Both I and II are correct", "Neither I nor II is correct"],
    correctIndex: 3,
    explanation: "Neither is correct: Chenani-Nashri was renamed Shyama Prasad Mukherjee Tunnel, and Pir Panjal (11.2 km) is the railway tunnel."
  },
  {
    id: 60,
    subject: "J&K GK",
    question: "Which is the 2nd largest fresh-water lake of Asia, situated on the foothills of Haramuk Mountain?",
    options: ["Wular Lake", "Surinsar Lake", "Dal Lake", "Manasbal Lake"],
    correctIndex: 0,
    explanation: "Wular Lake, located at the foothills of Mount Harmukh in Bandipora district, is cited in J&K exams as Asia's 2nd largest freshwater lake."
  },
  {
    id: 61,
    subject: "Numerical & Reasoning",
    question: "The H.C.F. and L.C.M. of two numbers are 84 and 21 respectively. If the ratio of the two numbers is 1 : 4, then the larger of the two numbers is",
    options: ["12", "48", "84", "108"],
    correctIndex: 2,
    explanation: "Note: In the printed paper, HCF (21) and LCM (84) were swapped. With ratio 1:4, the numbers are 21 and 84, so the larger number is 84."
  },
  {
    id: 62,
    subject: "Numerical & Reasoning",
    question: "An electronic device makes a beep after every 60 sec. Another device makes a beep after every 62 sec. They beeped together at 10 a.m. The next time, when they would beep together at the earliest is",
    options: ["10.30 a.m", "10.31 a.m", "10.59 a.m", "11 a.m"],
    correctIndex: 1,
    explanation: "LCM(60, 62) = 1860 seconds = 31 minutes. Beeping together at 10:00 a.m., they next beep together at 10:31 a.m."
  },
  {
    id: 63,
    subject: "Numerical & Reasoning",
    question: "One-third of the boys and one-half of the girls of a college participated in a social work project. If the number of participating students is 300 out of which 100 are boys, what is the total number of students in the college?",
    options: ["500", "600", "700", "800"],
    correctIndex: 2,
    explanation: "Total boys = 100 × 3 = 300. Participating girls = 300 - 100 = 200, so total girls = 200 × 2 = 400. Total students = 300 + 400 = 700."
  },
  {
    id: 64,
    subject: "Numerical & Reasoning",
    question: "A stairway 10 ft. high is such that each step accounts for half a foot upward and one foot forward. What distance will an ant travel if it starts from ground level to reach the top of the stairway?",
    options: ["30 ft", "33 ft", "10 ft", "29 ft"],
    correctIndex: 0,
    explanation: "Number of steps = 10 ft ÷ 0.5 ft = 20 steps. Total distance = 20 × (0.5 ft upward + 1 ft forward) = 30 ft."
  },
  {
    id: 65,
    subject: "Numerical & Reasoning",
    question: "If each child is given 10 sweets, there are 3 sweets left over. But if each is given 11, then the number of sweets is 4 less. Find the number of sweets.",
    options: ["37", "57", "73", "75"],
    correctIndex: 2,
    explanation: "Let children = x. 10x + 3 = 11x - 4 => x = 7 children. Total sweets = 10(7) + 3 = 73."
  },
  {
    id: 66,
    subject: "Numerical & Reasoning",
    question: "In a family, the average age of a father and a mother is 35 years. The average age of the father, mother and their only son is 27 years. What is the age of the son?",
    options: ["10 Years", "10.5 years", "11 Years", "12 years"],
    correctIndex: 2,
    explanation: "Sum of parents' ages = 35 × 2 = 70. Sum of all three = 27 × 3 = 81. Son's age = 81 - 70 = 11 years."
  },
  {
    id: 67,
    subject: "Numerical & Reasoning",
    question: "A library has an average of 510 visitors on Sundays and 240 on other days. The average number of visitors per day in a month of 30 days beginning with a Sunday is",
    options: ["250", "276", "280", "285"],
    correctIndex: 3,
    explanation: "A 30-day month starting on Sunday has 5 Sundays and 25 other days. Average = (5×510 + 25×240) / 30 = 8550 / 30 = 285."
  },
  {
    id: 68,
    subject: "Numerical & Reasoning",
    question: "Out of three numbers, the first is twice the second and is half of the third. If the average of the three numbers is 56, then difference of first and third numbers is",
    options: ["12", "20", "24", "48"],
    correctIndex: 3,
    explanation: "Let 2nd = x, 1st = 2x, 3rd = 4x. Sum = 7x = 3 × 56 = 168 => x = 24. Difference between 3rd and 1st = 4x - 2x = 2x = 48."
  },
  {
    id: 69,
    subject: "Numerical & Reasoning",
    question: "Four years ago, the average age of a family of four persons was 18 years. During this period, a baby was born. Today if the average age of the family is still 18 years, the age of the baby is",
    options: ["1.2 years", "2 years", "2.5 years", "3 years"],
    correctIndex: 1,
    explanation: "4 years ago, sum of 4 members = 72; today their sum = 72 + 16 = 88. Today's sum of 5 = 5 × 18 = 90 => baby's age = 2 years."
  },
  {
    id: 70,
    subject: "Numerical & Reasoning",
    question: "The monthly income of a person was Rs. 13500/- and his monthly expenditure was Rs. 9000/-. Next year, his income increased by 14% and his expenditure by 7%. Find the percentage increase in his savings.",
    options: ["38%", "28%", "32%", "45%"],
    correctIndex: 1,
    explanation: "Initial savings = 13500 - 9000 = 4500. Savings increase = (14% of 13500) - (7% of 9000) = 1890 - 630 = 1260. % increase = (1260/4500)×100 = 28%."
  },
  {
    id: 71,
    subject: "Numerical & Reasoning",
    question: "In an election between two candidates, 75% of the voters cast their votes, out of which 2% of the votes were declared invalid. A candidate got 9261 votes which were 75% of the total valid votes. Find the total number of voters enrolled in that election.",
    options: ["17,500", "16,800", "18,000", "15,500"],
    correctIndex: 1,
    explanation: "Valid votes = 9261 ÷ 0.75 = 12,348. Votes cast = 12,348 ÷ 0.98 = 12,600. Total enrolled voters = 12,600 ÷ 0.75 = 16,800."
  },
  {
    id: 72,
    subject: "Numerical & Reasoning",
    question: "A man's wage was reduced by 50%. Again the reduced wage was increased by 50%. Find his loss in terms of percentage.",
    options: ["25%", "30%", "20%", "35%"],
    correctIndex: 0,
    explanation: "Let initial wage = 100. After 50% cut = 50. After 50% rise = 50 × 1.5 = 75. Net loss = 100 - 75 = 25%."
  },
  {
    id: 73,
    subject: "Numerical & Reasoning",
    question: "A television manufacturer earns 20% profit by selling each T.V. set for Rs. 14400. If the production cost is increased by 15%, what should be the new selling price of a set so as to gain 15%?",
    options: ["Rs. 15870", "Rs. 15000", "Rs. 16500", "Rs. 16350"],
    correctIndex: 0,
    explanation: "Old CP = 14400 ÷ 1.20 = Rs. 12,000. New CP = 12000 × 1.15 = Rs. 13,800. New SP for 15% gain = 13800 × 1.15 = Rs. 15,870."
  },
  {
    id: 74,
    subject: "Numerical & Reasoning",
    question: "Five mangoes and four oranges cost as much as three mangoes and seven oranges. What is the ratio of the cost of one mango to the cost of one orange?",
    options: ["4 : 3", "1 : 3", "3 : 2", "5 : 2"],
    correctIndex: 2,
    explanation: "5M + 4O = 3M + 7O => 2M = 3O => Mango : Orange = 3 : 2."
  },
  {
    id: 75,
    subject: "Numerical & Reasoning",
    question: "Gautam started a business with a sum of Rs. 60,000/-. Jatin joined him 8 months later with a sum of Rs. 35,000/-. At what respective ratio will the two share the profit after two years?",
    options: ["2 : 1", "3 : 1", "18 : 7", "37 : 14"],
    correctIndex: 2,
    explanation: "Investment-time ratio = (60,000 × 24) : (35,000 × 16) = 1,440,000 : 560,000 = 18 : 7."
  },
  {
    id: 76,
    subject: "Numerical & Reasoning",
    question: "If 20 men can build a wall 56 metres long in 6 days, what length of a similar wall can be built by 35 men in 3 days?",
    options: ["53 m", "49 m", "64 m", "43 m"],
    correctIndex: 1,
    explanation: "Using (M1 × D1)/W1 = (M2 × D2)/W2: (20 × 6)/56 = (35 × 3)/L => L = (105 × 56) / 120 = 49 m."
  },
  {
    id: 77,
    subject: "Numerical & Reasoning",
    question: "Which two signs should be interchanged to make the given equation correct? 171 ÷ 3 - 16 + 72 × 4 - 12 = 572",
    options: ["× and -", "÷ and -", "÷ and +", "- and +"],
    correctIndex: 0,
    explanation: "Interchanging × and - gives: 171 ÷ 3 × 16 + 72 - 412 = 57 × 16 + 72 - 412 = 912 + 72 - 412 = 572."
  },
  {
    id: 78,
    subject: "Numerical & Reasoning",
    question: "Which of the following numbers will replace the question mark (?) in the given series? 11, 36, ?, 121, 185, 266",
    options: ["68", "72", "70", "63"],
    correctIndex: 1,
    explanation: "Differences are consecutive squares: +25 (5²), +36 (6²), +49 (7²), +64 (8²), +81 (9²). Thus 36 + 36 = 72."
  },
  {
    id: 79,
    subject: "Numerical & Reasoning",
    question: "In a certain code language, 'FARM' is coded as HDTP and 'EGGS' is coded as GJIV. How will 'FOOD' be coded in the same language?",
    options: ["HQQG", "GRQH", "HRQG", "HQRG"],
    correctIndex: 2,
    explanation: "Each letter shifts alternately by +2, +3, +2, +3: F+2=H, O+3=R, O+2=Q, D+3=G => HRQG."
  },
  {
    id: 80,
    subject: "Numerical & Reasoning",
    question: "Pointing to a man, Rocky (a man) said, \"He is the father of the daughter of my daughter-in-law.\" How Rocky is related to that man?",
    options: ["Uncle", "Son", "Father", "Brother-in-law"],
    correctIndex: 2,
    explanation: "The daughter of Rocky's daughter-in-law is Rocky's granddaughter, and her father is Rocky's son. Hence Rocky is the Father."
  },
  {
    id: 81,
    subject: "Numerical & Reasoning",
    question: "Which of the following numbers will replace the question mark (?) in the given series? 232, 221, 199, ?, 122, 67",
    options: ["155", "165", "177", "166"],
    correctIndex: 3,
    explanation: "Differences are multiples of 11: -11, -22, -33, -44, -55. Thus 199 - 33 = 166."
  },
  {
    id: 82,
    subject: "Numerical & Reasoning",
    question: "Select the option that represents the correct order of the given words as they would appear in an English dictionary: i. Appear, ii. Approach, iii. Approximate, iv. Apparition, v. Apparel",
    options: ["iv, v, i, ii, iii", "iv, i, v, ii, iii", "v, iv, i, ii, iii", "v, i, iv, ii, iii"],
    correctIndex: 2,
    explanation: "Alphabetical dictionary order: Apparel (v), Apparition (iv), Appear (i), Approach (ii), Approximate (iii)."
  },
  {
    id: 83,
    subject: "Numerical & Reasoning",
    question: "Select the option that is related to the third word in the same way as the second word is related to the first word: Vacant : Empty :: Enormous : ?",
    options: ["Sufficient", "Ample", "Huge", "Small"],
    correctIndex: 2,
    explanation: "Vacant and Empty are synonyms; similarly, Enormous is synonymous with Huge."
  },
  {
    id: 84,
    subject: "Numerical & Reasoning",
    question: "In the following question, select the odd letter/letters from the given alternatives.",
    options: ["GJJL", "EHHK", "ADDG", "VYYB"],
    correctIndex: 0,
    explanation: "EHHK, ADDG, and VYYB follow (+3, 0, +3) letter gaps, whereas GJJL follows (+3, 0, +2)."
  },
  {
    id: 85,
    subject: "Numerical & Reasoning",
    question: "In the following question, select the odd letter/letters from the given alternatives.",
    options: ["KLIO", "RSPT", "VWTX", "HIFJ"],
    correctIndex: 0,
    explanation: "RSPT, VWTX, and HIFJ follow (+1, -3, +4) letter shifts, whereas KLIO follows (+1, -3, +6)."
  },
  {
    id: 86,
    subject: "Computers",
    question: "Which of the following is the smallest unit of data in a computer?",
    options: ["Bit", "KB", "Nibble", "Byte"],
    correctIndex: 0,
    explanation: "A Bit (binary digit, 0 or 1) is the smallest unit of digital data in a computer."
  },
  {
    id: 87,
    subject: "Computers",
    question: "An example of an 'Internet search engine' is:",
    options: ["LINUX", "Yahoo", "Windows", "MS Excel"],
    correctIndex: 1,
    explanation: "Yahoo is an internet search engine, whereas Linux and Windows are OS and MS Excel is a spreadsheet app."
  },
  {
    id: 88,
    subject: "Computers",
    question: "Which of the following service allows a user to log in to another computer somewhere on the Internet?",
    options: ["e-mail", "UseNet", "Telnet", "FTP"],
    correctIndex: 2,
    explanation: "Telnet is a network protocol that provides command-line remote login access to another computer over TCP/IP."
  },
  {
    id: 89,
    subject: "Computers",
    question: "The \"S\" in HTTPS stands for?",
    options: ["Selected", "Secure", "Software", "System"],
    correctIndex: 1,
    explanation: "HTTPS stands for Hypertext Transfer Protocol Secure, using TLS/SSL encryption."
  },
  {
    id: 90,
    subject: "Computers",
    question: "What is the URL of a website?",
    options: [
      "It is the location of website on internet",
      "It is used to create internet",
      "It is the location of peripheral on internet",
      "None of these"
    ],
    correctIndex: 0,
    explanation: "A URL (Uniform Resource Locator) specifies the unique address/location of a webpage or resource on the internet."
  },
  {
    id: 91,
    subject: "Computers",
    question: "Which of these are web browsers?",
    options: ["Google Chrome", "Internet Explorer", "Brave", "All of these"],
    correctIndex: 3,
    explanation: "Google Chrome, Internet Explorer, and Brave are all web browsers."
  },
  {
    id: 92,
    subject: "Computers",
    question: "What does FTP stand for?",
    options: ["Folder Text Protocol", "File Transfer Push", "Fixed Terminology Placement", "File Transfer Protocol"],
    correctIndex: 3,
    explanation: "FTP stands for File Transfer Protocol, used for transferring files between a client and server."
  },
  {
    id: 93,
    subject: "Computers",
    question: "Which of the following natural element is the primary element in computer chips?",
    options: ["Silicon", "Carbon", "Iron", "None of these"],
    correctIndex: 0,
    explanation: "Silicon is the primary semiconductor element used to manufacture integrated circuits and computer chips."
  },
  {
    id: 94,
    subject: "Computers",
    question: "Which of the following is designed to control the operations of a computer?",
    options: ["Register", "Application Software", "Utility Software", "System Software"],
    correctIndex: 3,
    explanation: "System software (such as an operating system) manages hardware and controls overall computer operations."
  },
  {
    id: 95,
    subject: "Computers",
    question: "The compiler converts a program into",
    options: ["C Language", "Assembly Language", "Binary Language", "BASIC"],
    correctIndex: 2,
    explanation: "A compiler translates high-level source code into machine-readable Binary Language (machine code)."
  },
  {
    id: 96,
    subject: "Computers",
    question: "In MS-Excel, one can use the formula palette to",
    options: [
      "Format cells containing numbers",
      "Select and edit formula containing functions",
      "Enter data for a formula",
      "Select a range of cells for a formula"
    ],
    correctIndex: 1,
    explanation: "The Formula Palette in MS Excel helps users select, build, and edit formulas containing built-in functions."
  },
  {
    id: 97,
    subject: "Computers",
    question: "MS Windows is a",
    options: ["Database program", "Word Processing", "Operating system", "Graphic program"],
    correctIndex: 2,
    explanation: "Microsoft Windows is a family of graphical Operating Systems."
  },
  {
    id: 98,
    subject: "Computers",
    question: "World Wide Web is a standard maintained by",
    options: ["World Wide Corporation", "World Wide Web Center", "World Wide Consortium", "W3C"],
    correctIndex: 3,
    explanation: "World Wide Web standards are developed and maintained by W3C (World Wide Web Consortium)."
  },
  {
    id: 99,
    subject: "Computers",
    question: "A small text file created by a website that is stored in the user's computer is called",
    options: ["cookie", "cache", "malware", "registry"],
    correctIndex: 0,
    explanation: "A cookie is a small text file stored by a website in the user's browser to remember sessions and preferences."
  },
  {
    id: 100,
    subject: "Computers",
    question: "Select the correct match: i. A type of program created with the purpose of causing damage, stealing data or abusing computer system resources — 1. Privacy | ii. Any email or communication intended to trick the recipient to disclose sensitive information such as passwords — 2. Malware | iii. Protecting an original invention from being sold or used by others for a specific period — 3. Phishing | iv. Your right to control your personal information and decide who can use it — 4. Patents.",
    options: ["i-1, ii-3, iii-4, iv-2", "i-2, ii-3, iii-4, iv-1", "i-3, ii-4, iii-1, iv-2", "i-1, ii-2, iii-4, iv-3"],
    correctIndex: 1,
    explanation: "Malware = harmful software (2); Phishing = deceptive credential-stealing communication (3); Patents = invention protection (4); Privacy = control over personal data (1)."
  }
];
