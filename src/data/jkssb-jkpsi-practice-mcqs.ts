export type JkpsiQuestion = {
  id: number;
  subject:
    | "Reasoning"
    | "General Awareness"
    | "Quantitative Aptitude"
    | "English"
    | "Mathematical Abilities"
    | "Computer Proficiency";
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
};

type QuestionSeed = Omit<JkpsiQuestion, "id">;

const questionSeeds: QuestionSeed[] = [
  {
    subject: "Reasoning",
    question: "Compass is to direction as thermometer is to:",
    options: ["Pressure", "Temperature", "Humidity", "Speed"],
    correctIndex: 1,
    explanation: "A compass indicates direction; a thermometer measures temperature.",
  },
  {
    subject: "Reasoning",
    question: "Choose the pair that has the same relationship as 8 : 64.",
    options: ["6 : 36", "7 : 42", "9 : 72", "5 : 20"],
    correctIndex: 0,
    explanation: "Eight is squared to obtain 64. Likewise, 6² = 36.",
  },
  {
    subject: "Reasoning",
    question: "Find the next number: 3, 8, 15, 24, 35, __.",
    options: ["46", "47", "48", "49"],
    correctIndex: 2,
    explanation: "The differences are 5, 7, 9, and 11. The next difference is 13, so 35 + 13 = 48.",
  },
  {
    subject: "Reasoning",
    question: "Find the next letter group: B, E, I, N, T, __.",
    options: ["A", "Z", "B", "C"],
    correctIndex: 0,
    explanation:
      "The forward gaps increase by one: +3, +4, +5, +6; next is +7. From T, seven steps forward wraps to A.",
  },
  {
    subject: "Reasoning",
    question:
      "If POLICE is coded as QPMJDF by advancing each letter one place, how is FORCE coded?",
    options: ["GPSDF", "GQSDG", "EQDBD", "GPSDE"],
    correctIndex: 0,
    explanation: "Advance each letter one place: F→G, O→P, R→S, C→D, E→F; the code is GPSDF.",
  },
  {
    subject: "Reasoning",
    question: "A is the sister of B. B is the father of C. How is A related to C?",
    options: ["Mother", "Paternal aunt", "Sister", "Grandmother"],
    correctIndex: 1,
    explanation: "A is B's sister, and B is C's father. Therefore A is C's paternal aunt.",
  },
  {
    subject: "Reasoning",
    question: "Select the item that does not belong with the others.",
    options: ["Square", "Rectangle", "Triangle", "Cube"],
    correctIndex: 3,
    explanation:
      "Square, rectangle, and triangle are two-dimensional plane figures; a cube is three-dimensional.",
  },
  {
    subject: "Reasoning",
    question:
      "Ravi walks 8 km north, turns right and walks 6 km, then turns right and walks 8 km. Where is he from his starting point?",
    options: ["6 km east", "6 km west", "8 km north", "14 km east"],
    correctIndex: 0,
    explanation: "The north and south movements cancel. Ravi is 6 km east of his starting point.",
  },
  {
    subject: "Reasoning",
    question: "Complete the series: 2, 6, 18, 54, __.",
    options: ["108", "144", "162", "216"],
    correctIndex: 2,
    explanation: "Each term is multiplied by 3: 54 × 3 = 162.",
  },
  {
    subject: "Reasoning",
    question: "Complete the series: AZ, BY, CX, DW, __.",
    options: ["EV", "EU", "FV", "EW"],
    correctIndex: 0,
    explanation:
      "The first letters move forward A, B, C, D, E; the second move backward Z, Y, X, W, V. The next pair is EV.",
  },
  {
    subject: "Reasoning",
    question:
      "In a group of 60 candidates, 35 know Hindi, 30 know English, and 10 know neither. How many know both languages?",
    options: ["5", "10", "15", "25"],
    correctIndex: 2,
    explanation:
      "At least one language is known by 60 − 10 = 50. By inclusion-exclusion, both = 35 + 30 − 50 = 15.",
  },
  {
    subject: "Reasoning",
    question:
      "If all officers are graduates and some graduates are athletes, which conclusion follows?",
    options: [
      "All officers are athletes",
      "Some officers are athletes",
      "No officer is an athlete",
      "No definite conclusion about officers being athletes follows",
    ],
    correctIndex: 3,
    explanation:
      "The athletes among graduates need not include any officers. The premises do not establish an overlap between officers and athletes.",
  },
  {
    subject: "Reasoning",
    question:
      "If 1 January is a Monday, what day of the week is 1 February in the same non-leap year?",
    options: ["Tuesday", "Wednesday", "Thursday", "Friday"],
    correctIndex: 2,
    explanation:
      "January has 31 days, which is 3 weeks and 3 days. Monday advances by 3 days to Thursday.",
  },
  {
    subject: "Reasoning",
    question: "Choose the missing number: 4, 9, 19, 39, __.",
    options: ["69", "77", "79", "81"],
    correctIndex: 2,
    explanation: "Each term is twice the previous term plus 1: 39 × 2 + 1 = 79.",
  },
  {
    subject: "Reasoning",
    question: "If SOUTH is written as HTUOS, how is NORTH written using the same rule?",
    options: ["HTRON", "NROTH", "HRTON", "HTNOR"],
    correctIndex: 0,
    explanation: "The letters are written in reverse order. Reversing NORTH gives HTRON.",
  },
  {
    subject: "Reasoning",
    question: "P is taller than Q, and Q is taller than R. Which person is the shortest?",
    options: ["P", "Q", "R", "Cannot be determined"],
    correctIndex: 2,
    explanation: "The order is P > Q > R in height, so R is the shortest.",
  },
  {
    subject: "Reasoning",
    question: "Find the odd number out: 16, 25, 36, 48, 64.",
    options: ["16", "25", "48", "64"],
    correctIndex: 2,
    explanation: "16, 25, 36, and 64 are perfect squares. 48 is not a perfect square.",
  },
  {
    subject: "Reasoning",
    question: "If A = 1, B = 2, ..., Z = 26, what is the value of ABC?",
    options: ["3", "5", "6", "9"],
    correctIndex: 2,
    explanation: "A = 1, B = 2, and C = 3. Their sum is 1 + 2 + 3 = 6.",
  },
  {
    subject: "Reasoning",
    question: "Which term comes next: 1, 4, 10, 22, 46, __?",
    options: ["90", "92", "94", "96"],
    correctIndex: 2,
    explanation: "Each term is doubled and then 2 is added: 46 × 2 + 2 = 94.",
  },
  {
    subject: "Reasoning",
    question: "A clock shows 3:30. What is the smaller angle between its hands?",
    options: ["60°", "75°", "90°", "105°"],
    correctIndex: 1,
    explanation:
      "The minute hand is at 180°. The hour hand is at 3.5 × 30° = 105°. The difference is 75°.",
  },
  {
    subject: "General Awareness",
    question: "The Jammu and Kashmir Reorganisation Act, 2019 came into effect on:",
    options: ["5 August 2019", "31 October 2019", "26 January 2020", "15 August 2020"],
    correctIndex: 1,
    explanation:
      "The Act took effect on 31 October 2019, when the former state was reorganised into the Union Territories of Jammu and Kashmir and Ladakh.",
  },
  {
    subject: "General Awareness",
    question:
      "Which two Union Territories were formed from the former state under the 2019 reorganisation?",
    options: [
      "Jammu and Kashmir; Ladakh",
      "Jammu; Kashmir",
      "Ladakh; Himachal Pradesh",
      "Kashmir; Punjab",
    ],
    correctIndex: 0,
    explanation:
      "The 2019 reorganisation created the Union Territory of Jammu and Kashmir and the Union Territory of Ladakh.",
  },
  {
    subject: "General Awareness",
    question:
      "Which Union Territory has a legislature under the Jammu and Kashmir Reorganisation Act, 2019?",
    options: ["Ladakh only", "Jammu and Kashmir", "Both equally", "Neither"],
    correctIndex: 1,
    explanation:
      "The Act provides a Legislative Assembly for the Union Territory of Jammu and Kashmir; Ladakh is a Union Territory without a legislature.",
  },
  {
    subject: "General Awareness",
    question:
      "Which river flowing through the Kashmir Valley is known by its ancient Sanskrit name Vitasta?",
    options: ["Chenab", "Tawi", "Vitasta", "Ravi"],
    correctIndex: 2,
    explanation:
      "Vitasta is the ancient Sanskrit name for the Jhelum, which flows through the Kashmir Valley.",
  },
  {
    subject: "General Awareness",
    question: "The Chenab River is formed by the confluence of which rivers?",
    options: ["Chandra and Bhaga", "Beas and Ravi", "Jhelum and Kishanganga", "Tawi and Ujh"],
    correctIndex: 0,
    explanation:
      "The Chandra and Bhaga rivers meet at Tandi in Himachal Pradesh to form the Chenab.",
  },
  {
    subject: "General Awareness",
    question: "The Treaty of Amritsar of 1846 is associated with the transfer of Kashmir to:",
    options: ["Maharaja Ranjit Singh", "Gulab Singh", "Hari Singh", "Pratap Singh"],
    correctIndex: 1,
    explanation:
      "Under the Treaty of Amritsar, Gulab Singh acquired Kashmir from the British in 1846 and became the Maharaja of Jammu and Kashmir.",
  },
  {
    subject: "General Awareness",
    question: "Which pass connects the Kashmir Valley with the Jammu region by road?",
    options: ["Banihal Pass", "Zoji La", "Khardung La", "Shipki La"],
    correctIndex: 0,
    explanation:
      "Banihal Pass has traditionally linked the Jammu region with the Kashmir Valley; the Jawahar Tunnel and later road tunnels cross this corridor.",
  },
  {
    subject: "General Awareness",
    question:
      "Which lake in Srinagar is particularly associated with houseboats and shikara rides?",
    options: ["Wular Lake", "Dal Lake", "Mansar Lake", "Surinsar Lake"],
    correctIndex: 1,
    explanation:
      "Dal Lake in Srinagar is renowned for its houseboats, floating gardens, and shikara rides.",
  },
  {
    subject: "General Awareness",
    question:
      "Which constitutional article provides for a Finance Commission to recommend tax distribution?",
    options: ["Article 280", "Article 324", "Article 356", "Article 368"],
    correctIndex: 0,
    explanation:
      "Article 280 provides for the President to constitute a Finance Commission, generally every five years.",
  },
  {
    subject: "General Awareness",
    question:
      "The anti-defection provisions for Members of Parliament and State Legislatures are in which Schedule?",
    options: ["Eighth Schedule", "Ninth Schedule", "Tenth Schedule", "Twelfth Schedule"],
    correctIndex: 2,
    explanation:
      "The Tenth Schedule, added by the 52nd Constitutional Amendment, contains the anti-defection provisions.",
  },
  {
    subject: "General Awareness",
    question: "Who presides over a joint sitting of both Houses of the Indian Parliament?",
    options: [
      "President of India",
      "Vice-President of India",
      "Speaker of the Lok Sabha",
      "Chief Justice of India",
    ],
    correctIndex: 2,
    explanation:
      "The Speaker of the Lok Sabha presides over a joint sitting; the Deputy Speaker or another designated presiding officer may act in the Speaker's absence.",
  },
  {
    subject: "General Awareness",
    question:
      "Which body replaced the Planning Commission as the Government of India's policy think tank?",
    options: [
      "Finance Commission",
      "NITI Aayog",
      "National Development Council",
      "Election Commission",
    ],
    correctIndex: 1,
    explanation:
      "NITI Aayog was established in 2015 to replace the Planning Commission as a policy and cooperative-federalism institution.",
  },
  {
    subject: "General Awareness",
    question:
      "The Goods and Services Tax (GST) was introduced in India through which Constitutional Amendment?",
    options: ["99th", "100th", "101st", "102nd"],
    correctIndex: 2,
    explanation:
      "The Constitution (One Hundred and First Amendment) Act, 2016 enabled the introduction of GST.",
  },
  {
    subject: "General Awareness",
    question: "Which of the following is a major horticultural product associated with Kashmir?",
    options: ["Saffron", "Rubber", "Coconut", "Tea"],
    correctIndex: 0,
    explanation:
      "Kashmir is well known for saffron cultivation, particularly in the Pampore area, as well as apples and other temperate fruits.",
  },
  {
    subject: "General Awareness",
    question: "The Indus Waters Treaty between India and Pakistan was signed in:",
    options: ["1947", "1950", "1960", "1972"],
    correctIndex: 2,
    explanation:
      "India and Pakistan signed the Indus Waters Treaty in 1960 with the World Bank's assistance.",
  },
  {
    subject: "General Awareness",
    question:
      "Which Indian mission achieved a soft landing near the Moon's south polar region in August 2023?",
    options: ["Chandrayaan-1", "Chandrayaan-2", "Chandrayaan-3", "Mangalyaan"],
    correctIndex: 2,
    explanation:
      "Chandrayaan-3's lander made a successful lunar soft landing on 23 August 2023, near the Moon's south polar region.",
  },
  {
    subject: "General Awareness",
    question: "Which country held the G20 presidency and hosted the 2023 summit in New Delhi?",
    options: ["India", "Indonesia", "Brazil", "South Africa"],
    correctIndex: 0,
    explanation:
      "India held the G20 presidency in 2023 and hosted the leaders' summit in New Delhi.",
  },
  {
    subject: "General Awareness",
    question: "The headquarters of the Reserve Bank of India is located in:",
    options: ["New Delhi", "Mumbai", "Kolkata", "Chennai"],
    correctIndex: 1,
    explanation: "The Reserve Bank of India has its central office and headquarters in Mumbai.",
  },
  {
    subject: "General Awareness",
    question: "Which is the largest Indian state by area?",
    options: ["Madhya Pradesh", "Maharashtra", "Rajasthan", "Uttar Pradesh"],
    correctIndex: 2,
    explanation: "Rajasthan is India's largest state by geographical area.",
  },
  {
    subject: "General Awareness",
    question: "The headquarters of the International Solar Alliance is in:",
    options: ["Gurugram", "Geneva", "Nairobi", "New York"],
    correctIndex: 0,
    explanation: "The International Solar Alliance is headquartered in Gurugram, Haryana.",
  },
  {
    subject: "Quantitative Aptitude",
    question: "A value increases from 800 to 920. What is the percentage increase?",
    options: ["12%", "15%", "18%", "20%"],
    correctIndex: 1,
    explanation: "The increase is 920 − 800 = 120. Percentage increase = (120 ÷ 800) × 100 = 15%.",
  },
  {
    subject: "Quantitative Aptitude",
    question: "An article costing ₹1,250 is sold for ₹1,500. What is the profit percentage?",
    options: ["15%", "18%", "20%", "25%"],
    correctIndex: 2,
    explanation: "Profit = ₹1,500 − ₹1,250 = ₹250. Profit percentage = (250 ÷ 1,250) × 100 = 20%.",
  },
  {
    subject: "Quantitative Aptitude",
    question: "The average of 18, 24, 27, and x is 25. Find x.",
    options: ["29", "30", "31", "32"],
    correctIndex: 2,
    explanation:
      "The four numbers sum to 4 × 25 = 100. The known numbers sum to 69, so x = 100 − 69 = 31.",
  },
  {
    subject: "Quantitative Aptitude",
    question:
      "A can complete a task in 12 days and B in 18 days. How long do they take working together?",
    options: ["6 days", "7.2 days", "8 days", "9 days"],
    correctIndex: 1,
    explanation: "Their daily rates add to 1/12 + 1/18 = 5/36 of the task. Time = 36/5 = 7.2 days.",
  },
  {
    subject: "Quantitative Aptitude",
    question: "A 180-metre train passes a pole in 12 seconds. What is its speed in km/h?",
    options: ["45", "48", "54", "60"],
    correctIndex: 2,
    explanation: "Speed = 180 ÷ 12 = 15 m/s. Convert to km/h: 15 × 18/5 = 54 km/h.",
  },
  {
    subject: "Quantitative Aptitude",
    question:
      "A sum amounts to ₹1,276 in 2 years at 8% simple interest per year. Find the principal.",
    options: ["₹1,100", "₹1,125", "₹1,200", "₹1,250"],
    correctIndex: 0,
    explanation:
      "At simple interest, amount = P(1 + rt/100) = 1.16P. Thus P = 1,320 ÷ 1.16 = ₹1,100.",
  },
  {
    subject: "Quantitative Aptitude",
    question:
      "Two numbers are in the ratio 7:9 and their difference is 26. What is the larger number?",
    options: ["91", "104", "117", "130"],
    correctIndex: 2,
    explanation:
      "The difference is 2 ratio parts, so one part is 26 ÷ 2 = 13. The larger number is 9 × 13 = 117.",
  },
  {
    subject: "Quantitative Aptitude",
    question:
      "A shop gives successive discounts of 10% and 20% on a ₹2,000 item. What is the final price?",
    options: ["₹1,400", "₹1,440", "₹1,500", "₹1,600"],
    correctIndex: 1,
    explanation:
      "After 10% off, price = ₹1,800. Taking 20% off ₹1,800 gives ₹1,440. Successive discounts are not simply added.",
  },
  {
    subject: "Quantitative Aptitude",
    question:
      "The marked price of an item is ₹2,400. After a 15% discount, what is the selling price?",
    options: ["₹2,000", "₹2,040", "₹2,080", "₹2,160"],
    correctIndex: 1,
    explanation: "Discount = 15% of ₹2,400 = ₹360. Selling price = ₹2,400 − ₹360 = ₹2,040.",
  },
  {
    subject: "Quantitative Aptitude",
    question:
      "A 30-litre mixture contains milk and water in the ratio 4:1. How much water must be added to make the ratio 2:1?",
    options: ["4 litres", "5 litres", "6 litres", "8 litres"],
    correctIndex: 2,
    explanation:
      "The mixture has 24 L milk and 6 L water. For a 2:1 ratio, water must be 12 L, so add 6 L.",
  },
  {
    subject: "Quantitative Aptitude",
    question:
      "A car covers 240 km at 60 km/h and returns the same distance at 40 km/h. What is its average speed for the round trip?",
    options: ["45 km/h", "48 km/h", "50 km/h", "52 km/h"],
    correctIndex: 1,
    explanation:
      "Total distance = 480 km. Time = 240/60 + 240/40 = 4 + 6 = 10 h. Average speed = 480/10 = 48 km/h.",
  },
  {
    subject: "Quantitative Aptitude",
    question:
      "The HCF of two numbers is 12 and their LCM is 180. If one number is 36, find the other.",
    options: ["48", "54", "60", "72"],
    correctIndex: 2,
    explanation: "For two integers, product = HCF × LCM. Other number = (12 × 180) ÷ 36 = 60.",
  },
  {
    subject: "Quantitative Aptitude",
    question:
      "A population of 20,000 grows by 10% in one year and then falls by 10% the next year. What is it after two years?",
    options: ["19,800", "20,000", "20,200", "19,000"],
    correctIndex: 0,
    explanation: "After growth: 20,000 × 1.10 = 22,000. After decline: 22,000 × 0.90 = 19,800.",
  },
  {
    subject: "Quantitative Aptitude",
    question:
      "A boat's speed in still water is 12 km/h and the stream speed is 3 km/h. How long does it take to travel 45 km downstream?",
    options: ["3 hours", "4 hours", "5 hours", "6 hours"],
    correctIndex: 0,
    explanation: "Downstream speed = 12 + 3 = 15 km/h. Time = 45 ÷ 15 = 3 hours.",
  },
  {
    subject: "Quantitative Aptitude",
    question: "A candidate scores 336 marks out of 480. What percentage is this?",
    options: ["65%", "68%", "70%", "72%"],
    correctIndex: 2,
    explanation: "Percentage = (336 ÷ 480) × 100 = 70%.",
  },
  {
    subject: "English",
    question: "Choose the correct article: She is ___ honest officer.",
    options: ["a", "an", "the", "no article"],
    correctIndex: 1,
    explanation:
      "“Honest” begins with a vowel sound because the h is silent, so the correct article is “an.”",
  },
  {
    subject: "English",
    question: "Choose the synonym of “meticulous.”",
    options: ["Careless", "Thorough", "Hasty", "Uncertain"],
    correctIndex: 1,
    explanation:
      "Meticulous means very careful and attentive to detail; “thorough” is the closest option.",
  },
  {
    subject: "English",
    question: "Choose the antonym of “scarce.”",
    options: ["Rare", "Limited", "Abundant", "Insufficient"],
    correctIndex: 2,
    explanation: "Scarce means in short supply. Abundant means plentiful, its opposite.",
  },
  {
    subject: "English",
    question: "Select the correct preposition: The committee consists ___ five members.",
    options: ["from", "with", "of", "by"],
    correctIndex: 2,
    explanation:
      "The verb phrase is “consists of”; it introduces the members that make up the committee.",
  },
  {
    subject: "English",
    question: "Choose the grammatically correct sentence.",
    options: [
      "Neither of the answers are correct.",
      "Neither of the answers is correct.",
      "Neither answers is correct.",
      "Neither of answers are correct.",
    ],
    correctIndex: 1,
    explanation:
      "“Neither” is treated as singular in standard formal usage here, so it takes “is.”",
  },
  {
    subject: "English",
    question: "Fill in the blank: By the time the inspection began, the team ___ the records.",
    options: ["reviews", "has reviewed", "had reviewed", "will review"],
    correctIndex: 2,
    explanation:
      "The review was completed before another past event, so the past perfect “had reviewed” is appropriate.",
  },
  {
    subject: "English",
    question: "Choose the correctly spelled word.",
    options: ["Accomodation", "Accommodation", "Acommodation", "Accommadation"],
    correctIndex: 1,
    explanation: "The standard spelling is “accommodation,” with two c's and two m's.",
  },
  {
    subject: "English",
    question: "Change to passive voice: “The officer verified the documents.”",
    options: [
      "The documents verified the officer.",
      "The documents were verified by the officer.",
      "The documents are verified by the officer.",
      "The officer was verified by the documents.",
    ],
    correctIndex: 1,
    explanation:
      "Move the object “the documents” to subject position and use past simple passive: “were verified.”",
  },
  {
    subject: "English",
    question: "Choose the correct indirect speech: He said, “I am preparing for the examination.”",
    options: [
      "He said that I am preparing for the examination.",
      "He said that he was preparing for the examination.",
      "He says that he prepared for the examination.",
      "He said that he is prepare for the examination.",
    ],
    correctIndex: 1,
    explanation:
      "In reported speech after a past reporting verb, “am preparing” backshifts to “was preparing,” and “I” changes to “he.”",
  },
  {
    subject: "English",
    question: "Choose the meaning of the idiom “to break the ice.”",
    options: [
      "To end a friendship",
      "To begin a conversation in a tense or unfamiliar situation",
      "To create a serious problem",
      "To stop working suddenly",
    ],
    correctIndex: 1,
    explanation:
      "“Break the ice” means to ease initial awkwardness and start friendly interaction.",
  },
  {
    subject: "English",
    question: "Choose the correct determiner: There is ___ evidence to support the allegation.",
    options: ["many", "few", "little", "several"],
    correctIndex: 2,
    explanation:
      "“Evidence” is uncountable in this meaning. “Little evidence” correctly describes a small amount.",
  },
  {
    subject: "English",
    question: "Identify the error: “Each of the applicants have submitted an identity document.”",
    options: ["Each of the applicants", "have submitted", "an identity document", "No error"],
    correctIndex: 1,
    explanation: "“Each” is singular, so the verb should be “has submitted.”",
  },
  {
    subject: "English",
    question: "Choose the word closest in meaning to “impartial.”",
    options: ["Biased", "Neutral", "Hostile", "Indifferent"],
    correctIndex: 1,
    explanation:
      "Impartial means fair and not favouring either side; “neutral” is closest in meaning.",
  },
  {
    subject: "English",
    question:
      "Choose the correct conjunction: The evidence was limited, ___ the inquiry reached a firm conclusion.",
    options: ["because", "although", "yet", "unless"],
    correctIndex: 2,
    explanation:
      "“Yet” links two contrasting clauses: the evidence was limited, but a firm conclusion was reached.",
  },
  {
    subject: "English",
    question: "Choose the correct form: If she ___ earlier, she would have caught the train.",
    options: ["left", "has left", "had left", "would leave"],
    correctIndex: 2,
    explanation: "This is a third conditional. The if-clause uses past perfect: “had left.”",
  },
  {
    subject: "Mathematical Abilities",
    question: "Solve: 3(2x − 5) = 4x + 7.",
    options: ["8", "9", "10", "11"],
    correctIndex: 3,
    explanation: "Expand to 6x − 15 = 4x + 7. Then 2x = 22, so x = 11.",
  },
  {
    subject: "Mathematical Abilities",
    question: "If x + 1/x = 5, what is x² + 1/x²?",
    options: ["21", "23", "25", "27"],
    correctIndex: 1,
    explanation: "Square both sides: x² + 2 + 1/x² = 25. Subtract 2 to get 23.",
  },
  {
    subject: "Mathematical Abilities",
    question: "The roots of x² − 7x + 12 = 0 are:",
    options: ["2 and 6", "3 and 4", "−3 and −4", "1 and 12"],
    correctIndex: 1,
    explanation: "Factor the quadratic: x² − 7x + 12 = (x − 3)(x − 4). Thus the roots are 3 and 4.",
  },
  {
    subject: "Mathematical Abilities",
    question: "The angles of a triangle are in the ratio 2:3:4. What is the largest angle?",
    options: ["60°", "70°", "80°", "90°"],
    correctIndex: 2,
    explanation:
      "The ratio totals 9 parts. Each part is 180° ÷ 9 = 20°, so the largest angle is 4 × 20° = 80°.",
  },
  {
    subject: "Mathematical Abilities",
    question: "A right triangle has perpendicular sides 9 cm and 12 cm. What is its hypotenuse?",
    options: ["13 cm", "14 cm", "15 cm", "16 cm"],
    correctIndex: 2,
    explanation: "By Pythagoras, hypotenuse² = 9² + 12² = 81 + 144 = 225; the hypotenuse is 15 cm.",
  },
  {
    subject: "Mathematical Abilities",
    question: "The circumference of a circle is 44 cm. Using π = 22/7, find its radius.",
    options: ["5 cm", "6 cm", "7 cm", "14 cm"],
    correctIndex: 2,
    explanation: "Circumference = 2πr. Thus r = 44 ÷ (2 × 22/7) = 7 cm.",
  },
  {
    subject: "Mathematical Abilities",
    question:
      "Find the area of a trapezium whose parallel sides are 10 cm and 16 cm and height is 7 cm.",
    options: ["81 cm²", "91 cm²", "101 cm²", "182 cm²"],
    correctIndex: 1,
    explanation: "Area = ½ × (sum of parallel sides) × height = ½ × 26 × 7 = 91 cm².",
  },
  {
    subject: "Mathematical Abilities",
    question: "A cylinder has radius 3 cm and height 10 cm. Find its volume in terms of π.",
    options: ["30π cm³", "60π cm³", "90π cm³", "120π cm³"],
    correctIndex: 2,
    explanation: "Volume of a cylinder = πr²h = π × 3² × 10 = 90π cm³.",
  },
  {
    subject: "Mathematical Abilities",
    question: "Evaluate sin 30° + cos 60°.",
    options: ["0", "1/2", "1", "√3"],
    correctIndex: 2,
    explanation: "sin 30° = 1/2 and cos 60° = 1/2. Their sum is 1.",
  },
  {
    subject: "Mathematical Abilities",
    question:
      "A person stands 20 m from a tower. If the angle of elevation to its top is 45°, what is the tower's height, ignoring eye height?",
    options: ["10 m", "20 m", "20√2 m", "40 m"],
    correctIndex: 1,
    explanation: "tan 45° = height/20 = 1, so the height is 20 m.",
  },
  {
    subject: "Mathematical Abilities",
    question: "Find the mean of 4, 7, 9, 10, and 15.",
    options: ["8", "9", "10", "11"],
    correctIndex: 1,
    explanation: "Sum = 4 + 7 + 9 + 10 + 15 = 45. Divide by 5 observations: mean = 9.",
  },
  {
    subject: "Mathematical Abilities",
    question: "Find the median of 3, 8, 11, 14, 20, and 25.",
    options: ["11", "12", "12.5", "14"],
    correctIndex: 2,
    explanation:
      "There are six ordered values, so median is the average of the third and fourth: (11 + 14)/2 = 12.5.",
  },
  {
    subject: "Mathematical Abilities",
    question: "A fair die is rolled. What is the probability of obtaining a prime number?",
    options: ["1/3", "1/2", "2/3", "5/6"],
    correctIndex: 1,
    explanation:
      "Prime outcomes are 2, 3, and 5: three favourable outcomes out of six. Probability = 3/6 = 1/2.",
  },
  {
    subject: "Mathematical Abilities",
    question: "If the radius of a sphere is doubled, by what factor does its volume change?",
    options: ["2", "4", "6", "8"],
    correctIndex: 3,
    explanation:
      "Sphere volume is proportional to r³. Doubling the radius multiplies volume by 2³ = 8.",
  },
  {
    subject: "Mathematical Abilities",
    question:
      "The first five terms of an arithmetic progression are 7, 11, 15, 19, 23. What is its 12th term?",
    options: ["47", "49", "51", "53"],
    correctIndex: 2,
    explanation:
      "First term a = 7 and common difference d = 4. The 12th term is a + 11d = 7 + 44 = 51.",
  },
  {
    subject: "Computer Proficiency",
    question: "Which component executes arithmetic and logical operations in a computer?",
    options: ["Control unit", "ALU", "RAM", "Hard disk"],
    correctIndex: 1,
    explanation:
      "The Arithmetic Logic Unit (ALU), part of the CPU, performs arithmetic calculations and logical comparisons.",
  },
  {
    subject: "Computer Proficiency",
    question: "Which memory is volatile and loses its contents when power is switched off?",
    options: ["ROM", "RAM", "SSD", "DVD"],
    correctIndex: 1,
    explanation:
      "RAM is volatile working memory; its contents are normally lost when the computer is powered off.",
  },
  {
    subject: "Computer Proficiency",
    question: "Which device converts a paper document into a digital image?",
    options: ["Plotter", "Scanner", "Speaker", "Projector"],
    correctIndex: 1,
    explanation:
      "A scanner captures a physical document or image and converts it into digital data.",
  },
  {
    subject: "Computer Proficiency",
    question: "Which storage device has no moving mechanical parts and commonly uses flash memory?",
    options: ["Floppy disk", "SSD", "Magnetic tape", "Optical disc"],
    correctIndex: 1,
    explanation:
      "A solid-state drive (SSD) stores data in flash memory and has no spinning platters or moving read/write head.",
  },
  {
    subject: "Computer Proficiency",
    question: "In a spreadsheet, which formula adds the values in cells B2 through B8?",
    options: ["=ADD(B2:B8)", "=SUM(B2:B8)", "=TOTAL(B2-B8)", "=COUNT(B2:B8)"],
    correctIndex: 1,
    explanation: "The SUM function totals a range. The correct formula is =SUM(B2:B8).",
  },
  {
    subject: "Computer Proficiency",
    question: "Which keyboard shortcut commonly opens the Find dialog in a document?",
    options: ["Ctrl + F", "Ctrl + P", "Ctrl + Z", "Ctrl + N"],
    correctIndex: 0,
    explanation: "Ctrl + F opens Find in most common desktop applications and browsers.",
  },
  {
    subject: "Computer Proficiency",
    question:
      "Which protocol is primarily used to transfer web pages securely over an encrypted connection?",
    options: ["HTTP", "HTTPS", "FTP", "SMTP"],
    correctIndex: 1,
    explanation:
      "HTTPS uses TLS encryption to protect communication between a browser and a web server.",
  },
  {
    subject: "Computer Proficiency",
    question: "What is the main purpose of DNS on the internet?",
    options: [
      "Encrypt every email message",
      "Translate domain names into IP addresses",
      "Compress files for transfer",
      "Assign keyboard shortcuts",
    ],
    correctIndex: 1,
    explanation:
      "The Domain Name System resolves human-readable domain names to network IP addresses.",
  },
  {
    subject: "Computer Proficiency",
    question:
      "Which email field sends a copy to recipients whose addresses are hidden from other recipients?",
    options: ["To", "CC", "BCC", "Subject"],
    correctIndex: 2,
    explanation: "BCC (blind carbon copy) hides the listed recipients from other email recipients.",
  },
  {
    subject: "Computer Proficiency",
    question: "What is phishing?",
    options: [
      "A method of increasing processor speed",
      "A deceptive attempt to obtain sensitive information",
      "A routine file compression technique",
      "A type of spreadsheet chart",
    ],
    correctIndex: 1,
    explanation:
      "Phishing uses deceptive messages or websites to trick people into disclosing credentials or other sensitive information.",
  },
  {
    subject: "Computer Proficiency",
    question: "Which practice provides the strongest everyday protection for an online account?",
    options: [
      "Reuse one short password everywhere",
      "Share the password with a colleague",
      "Use a unique strong password and enable multi-factor authentication",
      "Save the password in a public document",
    ],
    correctIndex: 2,
    explanation:
      "A unique strong password limits reuse risk, while multi-factor authentication adds a second verification barrier.",
  },
  {
    subject: "Computer Proficiency",
    question: "Which network device forwards data between different IP networks?",
    options: ["Router", "Keyboard", "Scanner", "Repeater cable"],
    correctIndex: 0,
    explanation:
      "A router forwards packets between networks using network-layer addressing such as IP addresses.",
  },
  {
    subject: "Computer Proficiency",
    question: "What does the keyboard shortcut Ctrl + Z generally do?",
    options: [
      "Redo the last action",
      "Undo the last action",
      "Save the current file",
      "Print the current file",
    ],
    correctIndex: 1,
    explanation: "Ctrl + Z is the standard Undo shortcut in many applications.",
  },
  {
    subject: "Computer Proficiency",
    question: "Which file extension is commonly used for a modern Microsoft Excel workbook?",
    options: [".docx", ".pptx", ".xlsx", ".txt"],
    correctIndex: 2,
    explanation: "The standard extension for a modern Excel workbook is .xlsx.",
  },
  {
    subject: "Computer Proficiency",
    question: "What is the purpose of a firewall?",
    options: [
      "To cool the processor",
      "To filter network traffic according to security rules",
      "To create presentation slides",
      "To increase monitor resolution",
    ],
    correctIndex: 1,
    explanation:
      "A firewall monitors and filters incoming or outgoing network traffic based on configured security policies.",
  },
];

export const JKSSB_JKPSI_PRACTICE_MCQS: JkpsiQuestion[] = questionSeeds.map((question, index) => ({
  id: index + 1,
  ...question,
}));
