export type MtsQuestion = {
  id: number;
  subject:
    "Basic Mathematics" | "Basic Reasoning" | "Basic English" | "General Awareness & Science";
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
};

export const JKSSB_MTS_PRACTICE_MCQS: MtsQuestion[] = [
  {
    id: 1,
    subject: "Basic Mathematics",
    question: "What is 15% of 240?",
    options: ["30", "32", "36", "40"],
    correctIndex: 2,
    explanation: "Convert 15% to 0.15, then multiply: 0.15 × 240 = 36.",
  },
  {
    id: 2,
    subject: "Basic Mathematics",
    question: "Find the average of 12, 15, and 21.",
    options: ["14", "16", "18", "20"],
    correctIndex: 1,
    explanation: "Add the values: 12 + 15 + 21 = 48. Divide by 3 values: 48 ÷ 3 = 16.",
  },
  {
    id: 3,
    subject: "Basic Mathematics",
    question:
      "A worker completes 5 identical units of work in 4 days. At the same rate, how long will 15 units take?",
    options: ["10 days", "12 days", "15 days", "20 days"],
    correctIndex: 1,
    explanation:
      "15 units are three times 5 units. At the same rate, the time is also tripled: 4 × 3 = 12 days.",
  },
  {
    id: 4,
    subject: "Basic Mathematics",
    question: "A bus travels 150 km in 3 hours at a constant speed. What is its speed?",
    options: ["40 km/h", "45 km/h", "50 km/h", "60 km/h"],
    correctIndex: 2,
    explanation: "Speed = distance ÷ time = 150 ÷ 3 = 50 km/h.",
  },
  {
    id: 5,
    subject: "Basic Mathematics",
    question: "Two numbers are in the ratio 3:5 and add up to 64. What is the larger number?",
    options: ["24", "32", "40", "48"],
    correctIndex: 2,
    explanation:
      "The total is 3 + 5 = 8 ratio parts. Each part is 64 ÷ 8 = 8, so the larger number is 5 × 8 = 40.",
  },
  {
    id: 6,
    subject: "Basic Mathematics",
    question:
      "A father is three times as old as his son. Their ages add up to 48 years. How old is the son?",
    options: ["10 years", "12 years", "14 years", "16 years"],
    correctIndex: 1,
    explanation: "Let the son's age be x. Then 3x + x = 48, so 4x = 48 and x = 12.",
  },
  {
    id: 7,
    subject: "Basic Mathematics",
    question:
      "A fair six-sided die is rolled once. What is the probability of getting an even number?",
    options: ["1/2", "1/3", "2/3", "5/6"],
    correctIndex: 0,
    explanation:
      "The even outcomes are 2, 4, and 6: 3 favourable outcomes out of 6. Probability = 3/6 = 1/2.",
  },
  {
    id: 8,
    subject: "Basic Mathematics",
    question: "What is the highest common factor (HCF) of 36 and 48?",
    options: ["6", "8", "12", "24"],
    correctIndex: 2,
    explanation: "The common factors include 1, 2, 3, 4, 6, and 12. The greatest is 12.",
  },
  {
    id: 9,
    subject: "Basic Mathematics",
    question: "Find the least common multiple (LCM) of 12, 15, and 20.",
    options: ["30", "45", "60", "120"],
    correctIndex: 2,
    explanation:
      "Prime factors are 12 = 2²×3, 15 = 3×5, and 20 = 2²×5. Taking the highest powers gives 2²×3×5 = 60.",
  },
  {
    id: 10,
    subject: "Basic Mathematics",
    question: "What simple interest is earned on ₹2,000 at 5% per year for 3 years?",
    options: ["₹200", "₹300", "₹350", "₹400"],
    correctIndex: 1,
    explanation: "Simple interest = principal × rate × time ÷ 100 = 2,000 × 5 × 3 ÷ 100 = ₹300.",
  },
  {
    id: 11,
    subject: "Basic Mathematics",
    question: "A jacket marked at ₹1,500 is discounted by 20%. What is its sale price?",
    options: ["₹1,100", "₹1,150", "₹1,200", "₹1,250"],
    correctIndex: 2,
    explanation:
      "The discount is 20% of ₹1,500 = ₹300. Subtract it from the marked price: ₹1,500 − ₹300 = ₹1,200.",
  },
  {
    id: 12,
    subject: "Basic Mathematics",
    question: "What is two-thirds of 90?",
    options: ["30", "45", "60", "75"],
    correctIndex: 2,
    explanation: "First divide 90 by 3 to get 30; then multiply by 2: 30 × 2 = 60.",
  },
  {
    id: 13,
    subject: "Basic Mathematics",
    question:
      "Eight workers finish a job in 15 days. At the same rate, how many days will 12 workers take?",
    options: ["8 days", "9 days", "10 days", "12 days"],
    correctIndex: 2,
    explanation:
      "Total work is 8 × 15 = 120 worker-days. Divide by 12 workers: 120 ÷ 12 = 10 days.",
  },
  {
    id: 14,
    subject: "Basic Mathematics",
    question:
      "A 180-metre train passes a pole at 12 metres per second. How many seconds does it take?",
    options: ["12 seconds", "15 seconds", "18 seconds", "20 seconds"],
    correctIndex: 1,
    explanation: "To clear a pole, the train travels its own length. Time = 180 ÷ 12 = 15 seconds.",
  },
  {
    id: 15,
    subject: "Basic Mathematics",
    question: "A rectangle has a perimeter of 34 cm and a length of 10 cm. What is its area?",
    options: ["60 cm²", "70 cm²", "80 cm²", "90 cm²"],
    correctIndex: 1,
    explanation:
      "2(length + width) = 34, so length + width = 17 and width = 7 cm. Area = 10 × 7 = 70 cm².",
  },
  {
    id: 16,
    subject: "Basic Mathematics",
    question: "What is the perimeter of a square whose side is 9 cm?",
    options: ["18 cm", "27 cm", "36 cm", "45 cm"],
    correctIndex: 2,
    explanation: "A square has four equal sides. Perimeter = 4 × 9 = 36 cm.",
  },
  {
    id: 17,
    subject: "Basic Mathematics",
    question: "Two quantities are in the ratio 4:7, and their difference is 24. What is their sum?",
    options: ["72", "80", "88", "96"],
    correctIndex: 2,
    explanation:
      "The difference is 7 − 4 = 3 parts, so one part is 24 ÷ 3 = 8. Their sum is 11 × 8 = 88.",
  },
  {
    id: 18,
    subject: "Basic Mathematics",
    question: "If 25% of a number is 45, what is the number?",
    options: ["160", "170", "180", "200"],
    correctIndex: 2,
    explanation: "25% is one-quarter. If one-quarter is 45, the whole number is 45 × 4 = 180.",
  },
  {
    id: 19,
    subject: "Basic Mathematics",
    question: "What is the average of the first five positive even numbers?",
    options: ["4", "5", "6", "7"],
    correctIndex: 2,
    explanation: "The numbers are 2, 4, 6, 8, and 10. Their sum is 30, and 30 ÷ 5 = 6.",
  },
  {
    id: 20,
    subject: "Basic Mathematics",
    question:
      "A can complete a job in 10 days and B in 15 days. How long do they take working together?",
    options: ["5 days", "5.5 days", "6 days", "7.5 days"],
    correctIndex: 2,
    explanation:
      "Their daily rates add: 1/10 + 1/15 = 3/30 + 2/30 = 1/6 of the job per day. They finish in 6 days.",
  },
  {
    id: 21,
    subject: "Basic Reasoning",
    question: "Bird is to nest as bee is to ____.",
    options: ["Web", "Cave", "Hive", "Burrow"],
    correctIndex: 2,
    explanation: "A nest is a bird's dwelling; a hive is a bee colony's dwelling.",
  },
  {
    id: 22,
    subject: "Basic Reasoning",
    question: "Doctor is to hospital as teacher is to ____.",
    options: ["Court", "School", "Farm", "Bank"],
    correctIndex: 1,
    explanation:
      "A hospital is a common workplace for a doctor; a school is a common workplace for a teacher.",
  },
  {
    id: 23,
    subject: "Basic Reasoning",
    question: "Raj is Sita's brother. Sita is Mira's mother. How is Raj related to Mira?",
    options: ["Father", "Paternal uncle", "Grandfather", "Maternal uncle"],
    correctIndex: 3,
    explanation:
      "Sita is Mira's mother, and Raj is Sita's brother. A mother's brother is a maternal uncle.",
  },
  {
    id: 24,
    subject: "Basic Reasoning",
    question: "Which number is the odd one out?",
    options: ["2", "3", "5", "9"],
    correctIndex: 3,
    explanation: "2, 3, and 5 are prime numbers. 9 is composite because 3 × 3 = 9.",
  },
  {
    id: 25,
    subject: "Basic Reasoning",
    question:
      "A person walks 5 km north, then 3 km east, then 5 km south. Where are they relative to the starting point?",
    options: ["3 km north", "3 km east", "3 km west", "At the starting point"],
    correctIndex: 1,
    explanation:
      "The 5 km north and 5 km south movements cancel. The person is 3 km east of the start.",
  },
  {
    id: 26,
    subject: "Basic Reasoning",
    question: "A person is facing west and turns left. Which direction are they facing now?",
    options: ["North", "East", "South", "West"],
    correctIndex: 2,
    explanation: "When facing west, a left turn is toward the south.",
  },
  {
    id: 27,
    subject: "Basic Reasoning",
    question: "Find the next number: 2, 5, 10, 17, 26, __.",
    options: ["35", "36", "37", "38"],
    correctIndex: 2,
    explanation: "The differences are 3, 5, 7, and 9. The next difference is 11, so 26 + 11 = 37.",
  },
  {
    id: 28,
    subject: "Basic Reasoning",
    question: "Find the next number: 4, 9, 16, 25, __.",
    options: ["36", "40", "42", "49"],
    correctIndex: 0,
    explanation: "These are consecutive squares: 2², 3², 4², and 5². The next is 6² = 36.",
  },
  {
    id: 29,
    subject: "Basic Reasoning",
    question: "Find the next letter: A, C, F, J, O, __.",
    options: ["T", "V", "W", "U"],
    correctIndex: 3,
    explanation: "The letter jumps increase by 1: +2, +3, +4, +5. The next jump is +6: O → U.",
  },
  {
    id: 30,
    subject: "Basic Reasoning",
    question:
      "If each letter is replaced by the next letter in the alphabet, CAT becomes DBU. How does DOG become?",
    options: ["DPH", "EPH", "FPH", "EOG"],
    correctIndex: 1,
    explanation:
      "Move each letter forward by one: D → E, O → P, and G → H. Therefore, DOG becomes EPH.",
  },
  {
    id: 31,
    subject: "Basic Reasoning",
    question: "Calf is to cow as foal is to ____.",
    options: ["Sheep", "Goat", "Horse", "Deer"],
    correctIndex: 2,
    explanation: "A calf is the young of a cow; a foal is the young of a horse.",
  },
  {
    id: 32,
    subject: "Basic Reasoning",
    question: "All roses are flowers. Some flowers are red. Which statement must be true?",
    options: [
      "All roses are flowers",
      "All roses are red",
      "No roses are red",
      "All red things are roses",
    ],
    correctIndex: 0,
    explanation:
      "The first statement directly establishes that every rose belongs to the group of flowers. The second statement does not prove that roses are red.",
  },
  {
    id: 33,
    subject: "Basic Reasoning",
    question: "P is to the left of Q, and R is to the right of Q. Who is in the middle?",
    options: ["P", "Q", "R", "Cannot be determined"],
    correctIndex: 1,
    explanation: "The order is P, Q, R from left to right, so Q is in the middle.",
  },
  {
    id: 34,
    subject: "Basic Reasoning",
    question: "Arrange the letters of TABLE alphabetically. Which letter is third?",
    options: ["A", "E", "L", "T"],
    correctIndex: 1,
    explanation: "Alphabetically, the letters are A, B, E, L, T. The third letter is E.",
  },
  {
    id: 35,
    subject: "Basic Reasoning",
    question: "Which one is different from the others?",
    options: ["Cube", "Sphere", "Cylinder", "Circle"],
    correctIndex: 3,
    explanation:
      "A cube, sphere, and cylinder are three-dimensional solids. A circle is a two-dimensional shape.",
  },
  {
    id: 36,
    subject: "Basic Reasoning",
    question: "Book is to reading as fork is to ____.",
    options: ["Writing", "Eating", "Drawing", "Sleeping"],
    correctIndex: 1,
    explanation: "A book is used for reading; a fork is commonly used for eating.",
  },
  {
    id: 37,
    subject: "Basic Reasoning",
    question: "Find the next number: 3, 6, 12, 24, __.",
    options: ["36", "42", "48", "54"],
    correctIndex: 2,
    explanation: "Each term is twice the previous one: 24 × 2 = 48.",
  },
  {
    id: 38,
    subject: "Basic Reasoning",
    question: "A is the brother of B. B is the mother of C. How is A related to C?",
    options: ["Father", "Paternal uncle", "Maternal uncle", "Brother"],
    correctIndex: 2,
    explanation: "B is C's mother, and A is B's brother. Therefore, A is C's maternal uncle.",
  },
  {
    id: 39,
    subject: "Basic Reasoning",
    question: "If each letter is moved one step forward, FISH is coded as GJTI. How is LAMP coded?",
    options: ["MZNO", "MBNQ", "KZLO", "NBOQ"],
    correctIndex: 1,
    explanation:
      "Move each letter forward one place: L → M, A → B, M → N, and P → Q. The code is MBNQ—so option B is correct.",
  },
  {
    id: 40,
    subject: "Basic Reasoning",
    question: "If A = 1, B = 2, and so on, what is the value of the letter M?",
    options: ["11", "12", "13", "14"],
    correctIndex: 2,
    explanation: "Counting from A = 1 gives K = 11, L = 12, and M = 13.",
  },
  {
    id: 41,
    subject: "Basic English",
    question: "Choose the correct article: She is ___ honest officer.",
    options: ["a", "an", "the", "no article"],
    correctIndex: 1,
    explanation:
      "“Honest” begins with a vowel sound because the h is silent. Use “an” before a vowel sound.",
  },
  {
    id: 42,
    subject: "Basic English",
    question: "Choose the correct article: He studies at ___ university.",
    options: ["a", "an", "the", "no article"],
    correctIndex: 0,
    explanation:
      "“University” begins with the consonant sound /yoo/. Use “a” before a consonant sound.",
  },
  {
    id: 43,
    subject: "Basic English",
    question: "Choose the synonym of “rapid”.",
    options: ["Slow", "Quick", "Weak", "Late"],
    correctIndex: 1,
    explanation: "“Rapid” means happening or moving quickly, so “quick” is its synonym.",
  },
  {
    id: 44,
    subject: "Basic English",
    question: "Choose the antonym of “scarce”.",
    options: ["Rare", "Limited", "Abundant", "Small"],
    correctIndex: 2,
    explanation:
      "“Scarce” means insufficient or hard to find. “Abundant” means plentiful, its opposite.",
  },
  {
    id: 45,
    subject: "Basic English",
    question: "Complete the sentence: She is interested ___ learning English.",
    options: ["at", "on", "in", "for"],
    correctIndex: 2,
    explanation: "The standard collocation is “interested in” something or doing something.",
  },
  {
    id: 46,
    subject: "Basic English",
    question: "Complete the sentence: They have lived here ___ 2020.",
    options: ["for", "since", "from", "during"],
    correctIndex: 1,
    explanation:
      "Use “since” with a starting point in time, such as the year 2020. “For” is used with a duration.",
  },
  {
    id: 47,
    subject: "Basic English",
    question: "Choose the correct verb: Neither of the answers ___ correct.",
    options: ["are", "were", "is", "have"],
    correctIndex: 2,
    explanation:
      "“Neither” is treated as singular in this sentence, so it takes the singular verb “is.”",
  },
  {
    id: 48,
    subject: "Basic English",
    question: "Choose the grammatically correct sentence.",
    options: [
      "He do not like tea.",
      "He does not likes tea.",
      "He does not like tea.",
      "He don't likes tea.",
    ],
    correctIndex: 2,
    explanation:
      "With “he,” use “does not.” The base verb follows “does,” so the correct form is “does not like.”",
  },
  {
    id: 49,
    subject: "Basic English",
    question: "Complete the sentence: The children ___ playing when the bell rang.",
    options: ["was", "were", "is", "has"],
    correctIndex: 1,
    explanation:
      "“Children” is plural, and the past continuous form uses “were” with plural subjects.",
  },
  {
    id: 50,
    subject: "Basic English",
    question: "Choose the correct verb: Each of the students ___ a notebook.",
    options: ["have", "has", "are having", "were"],
    correctIndex: 1,
    explanation: "“Each” is singular, so it takes the singular verb “has.”",
  },
  {
    id: 51,
    subject: "Basic English",
    question: "Choose the correct determiner: There is ___ water left in the bottle.",
    options: ["many", "few", "a little", "several"],
    correctIndex: 2,
    explanation:
      "“Water” is uncountable. “A little” expresses a small amount of an uncountable noun.",
  },
  {
    id: 52,
    subject: "Basic English",
    question: "Choose the correct determiner: There are ___ apples in the basket.",
    options: ["much", "a little", "little", "few"],
    correctIndex: 3,
    explanation: "“Apples” is a plural countable noun. “Few” is used with plural countable nouns.",
  },
  {
    id: 53,
    subject: "Basic English",
    question: "Choose the correctly spelled word.",
    options: ["Acommodation", "Accomodation", "Accommodation", "Acomodation"],
    correctIndex: 2,
    explanation: "The correct spelling is “accommodation,” with two c's and two m's.",
  },
  {
    id: 54,
    subject: "Basic English",
    question: "Choose the correctly spelled word.",
    options: ["Seperate", "Separate", "Seperete", "Separrate"],
    correctIndex: 1,
    explanation: "The correct spelling is “separate”: s-e-p-a-r-a-t-e.",
  },
  {
    id: 55,
    subject: "Basic English",
    question: "Choose the correct sentence.",
    options: [
      "She is senior than me.",
      "She is senior to me.",
      "She is more senior than to me.",
      "She senior to me.",
    ],
    correctIndex: 1,
    explanation:
      "The adjective “senior” takes the preposition “to,” not “than.” The correct phrase is “senior to me.”",
  },
  {
    id: 56,
    subject: "Basic English",
    question: "Choose the sentence with correct word order.",
    options: [
      "She speaks fluently English.",
      "Fluently she English speaks.",
      "She speaks English fluently.",
      "English fluently speaks she.",
    ],
    correctIndex: 2,
    explanation:
      "The usual order is subject + verb + object + adverb: “She speaks English fluently.”",
  },
  {
    id: 57,
    subject: "Basic English",
    question: "Choose the correct passive form: “The chef cooked the meal.”",
    options: [
      "The meal cooked the chef.",
      "The meal was cooked by the chef.",
      "The meal is cooked by the chef yesterday.",
      "The chef was cooked by the meal.",
    ],
    correctIndex: 1,
    explanation:
      "The object “the meal” becomes the subject. Since “cooked” is simple past, use “was cooked”: “The meal was cooked by the chef.”",
  },
  {
    id: 58,
    subject: "Basic English",
    question: "Choose the correct verb: The list of names ___ on the desk.",
    options: ["are", "were", "is", "have"],
    correctIndex: 2,
    explanation:
      "The subject is “list,” which is singular. The phrase “of names” does not change the subject, so use “is.”",
  },
  {
    id: 59,
    subject: "Basic English",
    question: "Choose the correct conjunction: We stayed indoors ___ it was raining.",
    options: ["because", "although", "unless", "or"],
    correctIndex: 0,
    explanation: "“Because” introduces the reason we stayed indoors: it was raining.",
  },
  {
    id: 60,
    subject: "Basic English",
    question: "Choose the correctly punctuated sentence.",
    options: [
      "where are you going.",
      "Where are you going?",
      "Where are you going,",
      "where are you going!",
    ],
    correctIndex: 1,
    explanation: "A direct question begins with a capital letter and ends with a question mark.",
  },
  {
    id: 61,
    subject: "General Awareness & Science",
    question:
      "The Treaty of Amritsar (1846) is associated with the recognition of which ruler in Jammu and Kashmir?",
    options: [
      "Maharaja Gulab Singh",
      "Maharaja Ranjit Singh",
      "Maharaja Hari Singh",
      "Maharaja Pratap Singh",
    ],
    correctIndex: 0,
    explanation:
      "The Treaty of Amritsar was signed in 1846 between the British and Gulab Singh, recognizing him as Maharaja of Jammu and Kashmir.",
  },
  {
    id: 62,
    subject: "General Awareness & Science",
    question: "Which river flows through Srinagar?",
    options: ["Chenab", "Jhelum", "Ravi", "Beas"],
    correctIndex: 1,
    explanation: "The Jhelum flows through Srinagar and is a major river of the Kashmir Valley.",
  },
  {
    id: 63,
    subject: "General Awareness & Science",
    question: "Which is a well-known large freshwater lake in Jammu and Kashmir?",
    options: ["Wular Lake", "Sambhar Lake", "Chilika Lake", "Pulicat Lake"],
    correctIndex: 0,
    explanation: "Wular Lake, in the Kashmir Valley, is one of India's largest freshwater lakes.",
  },
  {
    id: 64,
    subject: "General Awareness & Science",
    question: "Pampore in Jammu and Kashmir is especially known for the cultivation of which crop?",
    options: ["Tea", "Saffron", "Coffee", "Jute"],
    correctIndex: 1,
    explanation:
      "Pampore is widely known for saffron cultivation and is often called the saffron town of Kashmir.",
  },
  {
    id: 65,
    subject: "General Awareness & Science",
    question:
      "Which language is traditionally associated with the Dogra region and is an official language of Jammu and Kashmir?",
    options: ["Konkani", "Dogri", "Assamese", "Malayalam"],
    correctIndex: 1,
    explanation:
      "Dogri is associated with the Dogra region and is among the official languages of the Union Territory of Jammu and Kashmir.",
  },
  {
    id: 66,
    subject: "General Awareness & Science",
    question:
      "Which horticultural crop is a major source of income for many growers in the Kashmir Valley?",
    options: ["Apple", "Rubber", "Coconut", "Cashew"],
    correctIndex: 0,
    explanation:
      "Apple cultivation is an important part of the Kashmir Valley's horticulture and economy.",
  },
  {
    id: 67,
    subject: "General Awareness & Science",
    question: "Gulmarg is particularly well known as a destination for which activity?",
    options: ["Desert camping", "Scuba diving", "Winter sports and skiing", "Tea auctions"],
    correctIndex: 2,
    explanation:
      "Gulmarg is a high-altitude tourist destination known for winter sports, including skiing.",
  },
  {
    id: 68,
    subject: "General Awareness & Science",
    question: "Lal Ded is remembered in Kashmiri culture primarily as a ____.",
    options: ["Poet and mystic", "Military commander", "Scientist", "Cricket player"],
    correctIndex: 0,
    explanation:
      "Lal Ded, also known as Lal Ishwari, was a Kashmiri mystic poet whose verses are part of the region's literary heritage.",
  },
  {
    id: 69,
    subject: "General Awareness & Science",
    question: "On which date was the Constitution of India adopted by the Constituent Assembly?",
    options: ["15 August 1947", "26 November 1949", "26 January 1950", "2 October 1950"],
    correctIndex: 1,
    explanation:
      "The Constituent Assembly adopted the Constitution on 26 November 1949. It came into force on 26 January 1950.",
  },
  {
    id: 70,
    subject: "General Awareness & Science",
    question: "The Quit India Movement was launched in which year?",
    options: ["1919", "1930", "1942", "1947"],
    correctIndex: 2,
    explanation:
      "The Indian National Congress launched the Quit India Movement in August 1942, during the Second World War.",
  },
  {
    id: 71,
    subject: "General Awareness & Science",
    question: "The Salt March led by Mahatma Gandhi in 1930 began at which ashram?",
    options: ["Sabarmati Ashram", "Sevagram Ashram", "Srirangapatna Ashram", "Phoenix Settlement"],
    correctIndex: 0,
    explanation: "Gandhi began the Dandi Salt March from Sabarmati Ashram in March 1930.",
  },
  {
    id: 72,
    subject: "General Awareness & Science",
    question: "Who was the first Prime Minister of independent India?",
    options: [
      "Sardar Vallabhbhai Patel",
      "Dr. Rajendra Prasad",
      "Jawaharlal Nehru",
      "Lal Bahadur Shastri",
    ],
    correctIndex: 2,
    explanation: "Jawaharlal Nehru became India's first Prime Minister after independence in 1947.",
  },
  {
    id: 73,
    subject: "General Awareness & Science",
    question: "Which is the lower house of the Parliament of India?",
    options: ["Rajya Sabha", "Lok Sabha", "Vidhan Parishad", "Legislative Council"],
    correctIndex: 1,
    explanation:
      "The Lok Sabha is the lower house of Parliament; the Rajya Sabha is the upper house.",
  },
  {
    id: 74,
    subject: "General Awareness & Science",
    question: "Fundamental Rights are contained in which part of the Constitution of India?",
    options: ["Part I", "Part II", "Part III", "Part IV"],
    correctIndex: 2,
    explanation: "Part III of the Constitution (Articles 12–35) contains the Fundamental Rights.",
  },
  {
    id: 75,
    subject: "General Awareness & Science",
    question: "Which Indian state has the largest area?",
    options: ["Madhya Pradesh", "Maharashtra", "Uttar Pradesh", "Rajasthan"],
    correctIndex: 3,
    explanation: "Rajasthan is India's largest state by area.",
  },
  {
    id: 76,
    subject: "General Awareness & Science",
    question: "Which river is often called the longest river flowing entirely within India?",
    options: ["Ganga", "Godavari", "Narmada", "Mahanadi"],
    correctIndex: 1,
    explanation:
      "The Godavari is the longest river whose course lies entirely within India. The Ganga system extends beyond India's borders.",
  },
  {
    id: 77,
    subject: "General Awareness & Science",
    question: "Indian Standard Time is based on which longitude?",
    options: ["68°7′ E", "75° E", "82°30′ E", "90° E"],
    correctIndex: 2,
    explanation:
      "Indian Standard Time is based on the 82°30′ east longitude, which passes near Mirzapur in Uttar Pradesh.",
  },
  {
    id: 78,
    subject: "General Awareness & Science",
    question: "What is the currency of Japan?",
    options: ["Won", "Yen", "Yuan", "Ringgit"],
    correctIndex: 1,
    explanation:
      "Japan's currency is the yen. The won is used in Korea, the yuan in China, and the ringgit in Malaysia.",
  },
  {
    id: 79,
    subject: "General Awareness & Science",
    question: "The Dronacharya Award is primarily given for excellence in which field?",
    options: ["Coaching in sports", "Scientific research", "Classical music", "Literature"],
    correctIndex: 0,
    explanation: "The Dronacharya Award recognizes outstanding coaches in sports and games.",
  },
  {
    id: 80,
    subject: "General Awareness & Science",
    question: "What is the capital of Bhutan?",
    options: ["Kathmandu", "Thimphu", "Dhaka", "Male"],
    correctIndex: 1,
    explanation:
      "Thimphu is the capital of Bhutan. Kathmandu, Dhaka, and Malé are the capitals of Nepal, Bangladesh, and Maldives respectively.",
  },
  {
    id: 81,
    subject: "General Awareness & Science",
    question: "Which of these is a renewable source of energy?",
    options: ["Coal", "Petroleum", "Solar energy", "Natural gas"],
    correctIndex: 2,
    explanation:
      "Solar energy is renewed continuously by sunlight. Coal, petroleum, and natural gas are finite fossil fuels.",
  },
  {
    id: 82,
    subject: "General Awareness & Science",
    question: "Which energy source is a fossil fuel and is non-renewable on a human time scale?",
    options: ["Wind", "Coal", "Tidal energy", "Sunlight"],
    correctIndex: 1,
    explanation:
      "Coal forms over geological time from ancient organic matter, so it cannot be replenished on a human time scale.",
  },
  {
    id: 83,
    subject: "General Awareness & Science",
    question: "Which gas is released as a by-product of photosynthesis?",
    options: ["Nitrogen", "Oxygen", "Methane", "Hydrogen"],
    correctIndex: 1,
    explanation:
      "During photosynthesis, plants use carbon dioxide and water to make sugars and release oxygen.",
  },
  {
    id: 84,
    subject: "General Awareness & Science",
    question: "Which everyday practice best helps prevent the spread of many infectious diseases?",
    options: [
      "Sharing drinking cups",
      "Regular handwashing with soap",
      "Avoiding all exercise",
      "Keeping food uncovered",
    ],
    correctIndex: 1,
    explanation:
      "Washing hands with soap removes many disease-causing organisms and reduces their transfer to food, surfaces, and other people.",
  },
  {
    id: 85,
    subject: "General Awareness & Science",
    question: "Malaria is commonly transmitted to humans by the bite of an infected ____ mosquito.",
    options: ["Female Anopheles", "Male Anopheles", "Female housefly", "Male Aedes"],
    correctIndex: 0,
    explanation:
      "Malaria parasites are transmitted through the bite of an infected female Anopheles mosquito.",
  },
  {
    id: 86,
    subject: "General Awareness & Science",
    question: "Which condition is generally classified as non-communicable?",
    options: ["Measles", "Cholera", "Type 2 diabetes", "Influenza"],
    correctIndex: 2,
    explanation:
      "Type 2 diabetes does not spread from person to person. Measles, cholera, and influenza are infectious diseases.",
  },
  {
    id: 87,
    subject: "General Awareness & Science",
    question: "A prolonged deficiency of vitamin C can cause which disease?",
    options: ["Rickets", "Scurvy", "Night blindness", "Beriberi"],
    correctIndex: 1,
    explanation:
      "Vitamin C deficiency causes scurvy. Rickets is associated with vitamin D deficiency, night blindness with vitamin A, and beriberi with vitamin B1.",
  },
  {
    id: 88,
    subject: "General Awareness & Science",
    question: "Which nutrient is especially important for growth and repair of body tissues?",
    options: ["Proteins", "Water only", "Mineral salts only", "Dietary fibre"],
    correctIndex: 0,
    explanation:
      "Proteins supply amino acids used to build and repair body tissues. Other nutrients have important but different roles.",
  },
  {
    id: 89,
    subject: "General Awareness & Science",
    question: "In human cells, respiration releases usable energy mainly by breaking down ____.",
    options: ["Glucose", "Sand", "Chlorophyll", "Cellulose only"],
    correctIndex: 0,
    explanation:
      "Cellular respiration breaks down glucose, usually using oxygen, to release energy for cell activities.",
  },
  {
    id: 90,
    subject: "General Awareness & Science",
    question: "Which organ filters waste from the blood to form urine?",
    options: ["Lungs", "Kidneys", "Stomach", "Pancreas"],
    correctIndex: 1,
    explanation: "The kidneys filter blood, remove wastes and excess water, and produce urine.",
  },
  {
    id: 91,
    subject: "General Awareness & Science",
    question: "In most food chains, green plants are classified as ____.",
    options: ["Consumers", "Producers", "Decomposers", "Parasites"],
    correctIndex: 1,
    explanation:
      "Green plants make their own food using sunlight, carbon dioxide, and water, so they are producers.",
  },
  {
    id: 92,
    subject: "General Awareness & Science",
    question: "Which sequence correctly shows a simple food chain?",
    options: [
      "Grass → grasshopper → frog → snake",
      "Snake → grass → frog → grasshopper",
      "Frog → grasshopper → grass → snake",
      "Grasshopper → snake → grass → frog",
    ],
    correctIndex: 0,
    explanation:
      "Grass is eaten by a grasshopper, which can be eaten by a frog; a snake may then eat the frog.",
  },
  {
    id: 93,
    subject: "General Awareness & Science",
    question: "Which organisms commonly act as decomposers in an ecosystem?",
    options: ["Fungi and bacteria", "Green plants only", "Deer and rabbits", "Eagles and hawks"],
    correctIndex: 0,
    explanation:
      "Fungi and bacteria break down dead organisms and wastes, returning nutrients to the ecosystem.",
  },
  {
    id: 94,
    subject: "General Awareness & Science",
    question:
      "The ozone layer that absorbs much of the Sun's harmful ultraviolet radiation is mainly in the ____.",
    options: ["Troposphere", "Stratosphere", "Mesosphere", "Exosphere"],
    correctIndex: 1,
    explanation:
      "The ozone layer is concentrated in the stratosphere, where it absorbs much of the Sun's ultraviolet radiation.",
  },
  {
    id: 95,
    subject: "General Awareness & Science",
    question:
      "Which gas is a major contributor to the enhanced greenhouse effect from human activities?",
    options: ["Carbon dioxide", "Argon", "Neon", "Helium"],
    correctIndex: 0,
    explanation:
      "Human activities such as burning fossil fuels increase atmospheric carbon dioxide, which traps outgoing heat.",
  },
  {
    id: 96,
    subject: "General Awareness & Science",
    question: "At standard atmospheric pressure, pure water boils at approximately ____.",
    options: ["0°C", "50°C", "100°C", "150°C"],
    correctIndex: 2,
    explanation:
      "At standard atmospheric pressure, water's boiling point is 100°C. The boiling point changes with pressure.",
  },
  {
    id: 97,
    subject: "General Awareness & Science",
    question: "Which option is an example of non-conventional renewable energy?",
    options: ["Diesel", "Tidal energy", "Coal", "Kerosene"],
    correctIndex: 1,
    explanation:
      "Tidal energy uses the movement of ocean tides and is renewable. The other options are petroleum or coal fuels.",
  },
  {
    id: 98,
    subject: "General Awareness & Science",
    question:
      "Which action can make household drinking water safer when its source may contain disease-causing microbes?",
    options: [
      "Boiling it adequately",
      "Adding soil",
      "Leaving it uncovered",
      "Mixing it with unfiltered water",
    ],
    correctIndex: 0,
    explanation:
      "Bringing water to a rolling boil and maintaining it adequately kills many disease-causing microorganisms. Store treated water in a clean, covered container.",
  },
  {
    id: 99,
    subject: "General Awareness & Science",
    question:
      "A sudden increase in algae in a lake after excess fertilizer runoff is most closely linked to ____.",
    options: ["Eutrophication", "Ozone formation", "Desertification", "Condensation"],
    correctIndex: 0,
    explanation:
      "Nutrient-rich runoff can cause excessive algae growth, a process called eutrophication. Decomposition of the algae can lower dissolved oxygen.",
  },
  {
    id: 100,
    subject: "General Awareness & Science",
    question: "Which habit helps conserve water at home?",
    options: [
      "Leaving taps running while brushing",
      "Repairing leaking taps promptly",
      "Washing small loads in a full tub",
      "Hosing down a driveway daily",
    ],
    correctIndex: 1,
    explanation:
      "A leaking tap wastes water continuously. Repairing it promptly conserves water without reducing essential use.",
  },
];
