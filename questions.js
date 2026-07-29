/**
 * Class 7 AI & Robotics Quiz Question Bank
 * Contains 60 questions divided across 3 chapters:
 * Chapter 1: Design with Google Sites (20 questions)
 * Chapter 2: AI Domain: Natural Language Processing (20 questions)
 * Chapter 3: Statistical Data & Ethics (20 questions)
 */

const questionBank = [
  // ================= CHAPTER 1: DESIGN WITH GOOGLE SITES (1-20) =================
  {
    id: 1,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Define Website",
    question: "What is a website primarily composed of?",
    options: [
      "A collection of interconnected web pages hosted on a web server",
      "A single offline text document containing code",
      "A physical hardware device stored inside a computer cabinet",
      "A database software that can only run on local machines"
    ],
    answer: 0,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 2,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Define Website",
    question: "What does URL stand for in the context of web design?",
    options: [
      "Unified Resource Linker",
      "Uniform Resource Locator",
      "Universal Registry Location",
      "Unique Retrieval Locator"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 3,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Google Sites",
    question: "Which of the following describes Google Sites?",
    options: [
      "A paid database management tool for advanced SQL developers",
      "A free, structured wiki- and website-creation tool offered by Google",
      "A programming language used to code robotic arms",
      "A hardware component used to connect computers to the internet"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 4,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Google Sites",
    question: "Do you need advanced coding skills (like HTML/CSS/JS) to build a basic website using Google Sites?",
    options: [
      "Yes, you must write all scripts manually from scratch",
      "No, it uses a drag-and-drop visual interface",
      "Yes, but only for configuring the web server database",
      "No, but you must know how to compile C++ code"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 5,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Create Website",
    question: "How do you add a new page to your Google Sites project?",
    options: [
      "By writing a 'new-page' command in the command prompt",
      "Using the 'Pages' tab in the right sidebar and clicking the '+' button",
      "Right-clicking the desktop and selecting 'Create New Webpage'",
      "Google Sites only supports single-page websites; pages cannot be added"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 6,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Create Website",
    question: "Which Google Sites layout element allows you to easily display multiple images side-by-side with descriptions?",
    options: [
      "Text Box",
      "Content Blocks",
      "Collapsible Group",
      "Image Carousel"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 7,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Publish Website",
    question: "What does publishing a Google Site do?",
    options: [
      "It deletes all draft content to clear up space",
      "It makes the site accessible to others on the web via a public URL",
      "It downloads the site as a .EXE executable file to your computer",
      "It converts the website into a printed physical catalog"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 8,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Create Website",
    question: "What is the purpose of the 'Themes' tab in Google Sites?",
    options: [
      "To change the language translations of the website content",
      "To customize the overall design, colors, and fonts of the site",
      "To run antivirus scans on your site's resources",
      "To add voice commands and NLP to your pages"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 9,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Create Website",
    question: "Which of the following assets CANNOT be directly embedded into a Google Site from the Insert panel?",
    options: [
      "YouTube Videos",
      "Google Sheets and Forms",
      "A database server application running Python code",
      "Google Maps location pins"
    ],
    answer: 2,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 10,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Define Website",
    question: "What is the function of the homepage of a website?",
    options: [
      "To act as the main entry point and index page of the site",
      "To display search engine settings only",
      "To store administrative passwords in plaintext",
      "To block unauthorized users from viewing any pages"
    ],
    answer: 0,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 11,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Publish Website",
    question: "If you edit a published Google Site, do visitors immediately see the changes?",
    options: [
      "Yes, edits are instantly live without any further action",
      "No, you must click 'Publish' again to push draft updates live",
      "No, updates are delayed by exactly 24 hours automatically",
      "Yes, but only if they are using a Google Chrome browser"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 12,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Google Sites",
    question: "Where are Google Sites files saved automatically?",
    options: [
      "On the local hard disk under 'C:/GoogleSites'",
      "In the user's Google Drive storage",
      "On an external USB flash drive",
      "They are not saved and must be downloaded manually"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 13,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Create Website",
    question: "What is the function of the 'Collapsible Group' element in Google Sites?",
    options: [
      "To delete multiple web pages at once",
      "To create expandable text fields that hide details until clicked",
      "To group image files together into a zip format",
      "To reduce the size of the browser window automatically"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 14,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Create Website",
    question: "Which of the following is a security precaution when sharing a draft Google Site for collaboration?",
    options: [
      "Make everyone on the internet an administrator",
      "Only invite specific collaborators by email and manage their permissions",
      "Disable password login on your Google Account",
      "Publish the site under a hidden, secret website URL"
    ],
    answer: 1,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 15,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Publish Website",
    question: "What happens when you click the 'Preview' button in Google Sites?",
    options: [
      "It publishes the site immediately to the public web",
      "It shows what the site will look like on desktop, tablet, and mobile",
      "It opens the page code in an advanced programming text editor",
      "It displays a summary of website visitors and web traffic"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 16,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Define Website",
    question: "What does DNS stand for in relation to accessing websites?",
    options: [
      "Data Network System",
      "Domain Name System",
      "Digital Navigation Software",
      "Domain Node Server"
    ],
    answer: 1,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 17,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Create Website",
    question: "How can you link one page to another internal page in Google Sites?",
    options: [
      "By manually copying the public IP address of the server",
      "By selecting text, clicking the 'Insert Link' icon, and choosing the page name",
      "By writing a custom Javascript redirect script",
      "Google Sites doesn't support linking between its own internal pages"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 18,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Publish Website",
    question: "Which setting allows you to control who can view your published Google Site?",
    options: [
      "The layout settings",
      "The 'Publish Settings' under the sharing/publish menu",
      "The theme settings",
      "The Google Drive trash manager"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 19,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Create Website",
    question: "In Google Sites, which element is best suited to collect student opinions or surveys directly on the site?",
    options: [
      "Google Drive Folder",
      "Google Forms embed",
      "Collapsible Group",
      "Image Carousel"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 20,
    chapter: "Chapter 1: Design with Google Sites",
    topic: "Publish Website",
    question: "What is a custom domain in Google Sites?",
    options: [
      "A completely new design theme that you code yourself",
      "A professional web address (e.g. www.myschool.com) mapped to your site",
      "A localized network that prevents external internet users from viewing",
      "An offline backup file of the website's structure"
    ],
    answer: 1,
    xp: 25,
    difficulty: "Hard"
  },

  // ================= CHAPTER 2: AI DOMAIN - NATURAL LANGUAGE PROCESSING (21-40) =================
  {
    id: 21,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "AI Domains",
    question: "Which of the following is NOT one of the three primary domains of Artificial Intelligence?",
    options: [
      "Data Sciences",
      "Computer Vision",
      "Natural Language Processing",
      "Robotic Mechanical Assembling"
    ],
    answer: 3,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 22,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "NLP",
    question: "What is Natural Language Processing (NLP)?",
    options: [
      "A domain of AI that helps computers understand, interpret, and manipulate human language",
      "A programming method to translate machine code into assembly code",
      "A robotic process of walking and navigating physical obstacles",
      "A graphics rendering pipeline for video games"
    ],
    answer: 0,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 23,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "NLP",
    question: "Which of these is a form of 'Natural Language'?",
    options: [
      "Python source code",
      "English, Hindi, or Spanish spoken by humans",
      "Binary files containing zeros and ones",
      "SQL database query commands"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 24,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Working of NLP",
    question: "What is 'Tokenization' in NLP?",
    options: [
      "Converting text sentences into digital currency coins",
      "Breaking down a text document or sentence into smaller units called tokens (words/phrases)",
      "Translating English sentences directly into French text",
      "Removing all vowels from a paragraphs structure"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 25,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Working of NLP",
    question: "In NLP preprocessing, what are 'Stop Words'?",
    options: [
      "Commands that shut down the AI server computer",
      "Commonly used words (like 'is', 'the', 'and') that are filtered out to focus on key terms",
      "Words that violate security guidelines and are blocked",
      "Words that are spelled incorrectly in a text corpus"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 26,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Working of NLP",
    question: "What is the difference between Stemming and Lemmatization?",
    options: [
      "Stemming checks spelling, while lemmatization checks grammar",
      "Stemming cuts off word endings crudely; Lemmatization uses vocabulary and morphological analysis to find the base form",
      "Stemming is used for audio files, whereas lemmatization is for video files",
      "There is no difference; they are two names for tokenization"
    ],
    answer: 1,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 27,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Applications of NLP",
    question: "Which of the following is a common real-world application of NLP?",
    options: [
      "Autonomous self-driving car pathfinding",
      "Spam email filtering and classification",
      "Predicting earthquakes using tectonic data",
      "Facial recognition security locks"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 28,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Applications of NLP",
    question: "Voice assistants like Apple's Siri, Amazon's Alexa, and Google Assistant primarily use which AI domain to interact with you?",
    options: [
      "Computer Vision",
      "Natural Language Processing",
      "Blockchain Security",
      "Mechanical Robotics"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 29,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Working of NLP",
    question: "What is the purpose of 'Part-of-Speech (POS) Tagging' in NLP?",
    options: [
      "To mark words in a text as corresponding to a particular part of speech (nouns, verbs, adjectives, etc.)",
      "To tag fake news and remove it from social networks",
      "To count the total number of characters in a document",
      "To separate text paragraphs into distinct chapters"
    ],
    answer: 0,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 30,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Working of NLP",
    question: "Which of the following is a task under 'Syntax Analysis' in NLP?",
    options: [
      "Identifying the sentiment (positive/negative) of a product review",
      "Parsing a sentence to analyze its grammatical structure",
      "Translating a speech audio file into an image",
      "Recognizing faces in a crowd"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 31,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Applications of NLP",
    question: "What is 'Sentiment Analysis'?",
    options: [
      "The process of detecting the emotional tone (positive, negative, neutral) behind a body of text",
      "The process of teaching robots how to cry and feel physical pain",
      "A way to calculate mathematical equations using text strings",
      "The process of cleaning computer hardware of dust particles"
    ],
    answer: 0,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 32,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Applications of NLP",
    question: "Smart Reply features in Gmail (which suggest quick replies like 'Thank you!' or 'Got it!') are powered by:",
    options: [
      "Computer Vision models",
      "Natural Language Processing models",
      "Robotic physical switches",
      "Manual human operators reading every email"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 33,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Working of NLP",
    question: "Why is human language difficult for computers to process?",
    options: [
      "Because human language is rule-based and highly structured",
      "Because human language is full of ambiguity, sarcasm, idioms, and context-dependent meanings",
      "Because computers do not have microphones built into them",
      "Because text files occupy too much memory on modern hard disks"
    ],
    answer: 1,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 34,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "NLP",
    question: "What does 'NLU' stand for in the context of NLP development?",
    options: [
      "Natural Language Utility",
      "Natural Language Understanding",
      "Neural Logical Unit",
      "Normalized Language User"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 35,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "NLP",
    question: "What does 'NLG' stand for in NLP?",
    options: [
      "Natural Language Generator",
      "Natural Language Generation",
      "Network Language Gateway",
      "Node Logistic Grid"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 36,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Applications of NLP",
    question: "Which NLP application helps a user translate a full website from Japanese to German automatically?",
    options: [
      "Optical Character Recognition (OCR)",
      "Machine Translation",
      "Sentiment Classification",
      "Speech Synthesis"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 37,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Working of NLP",
    question: "In Lemmatization, what would the word 'better' be reduced to as its root (lemma)?",
    options: [
      "bet",
      "good",
      "bettered",
      "betting"
    ],
    answer: 1,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 38,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Working of NLP",
    question: "In Stemming, what would the words 'studying', 'studies', and 'studied' likely be reduced to?",
    options: [
      "study",
      "studi",
      "student",
      "learn"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 39,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Applications of NLP",
    question: "An AI conversational agent designed to simulate human dialogue and help customers resolve order issues online is called a:",
    options: [
      "Search Engine Spider",
      "Chatbot",
      "Database Administrator",
      "Robotic arm controller"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 40,
    chapter: "Chapter 2: AI Domain: Natural Language Processing",
    topic: "Working of NLP",
    question: "Which step in NLP determines the meaning of words by analyzing their relationship with other words in a sentence?",
    options: [
      "Tokenization",
      "Semantic Analysis",
      "Lexical Analysis",
      "Stop word removal"
    ],
    answer: 1,
    xp: 25,
    difficulty: "Hard"
  },

  // ================= CHAPTER 3: STATISTICAL DATA & ETHICS (41-60) =================
  {
    id: 41,
    chapter: "Chapter 3: Statistical Data",
    topic: "Statistical Data",
    question: "What is 'Statistical Data' in the context of Artificial Intelligence?",
    options: [
      "A collection of numerical facts, measurements, or observations used to train machine learning models",
      "A code file written in the binary system",
      "A set of rules for constructing heavy metal robots",
      "The electric currents flowing through computer chips"
    ],
    answer: 0,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 42,
    chapter: "Chapter 3: Statistical Data",
    topic: "Real Life Uses",
    question: "Which of the following is a real-life use of statistical data in weather forecasting AI?",
    options: [
      "Analyzing past temperature and pressure records to predict future storms",
      "Controlling the brightness of display screens",
      "Recording sound clips of rain and playing them back",
      "Calculating the speed of mechanical fan blades"
    ],
    answer: 0,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 43,
    chapter: "Chapter 3: Statistical Data",
    topic: "Ethics in AI",
    question: "What does 'AI Ethics' refer to?",
    options: [
      "The maximum speed at which an AI model can calculate equations",
      "A set of values, principles, and techniques that guide the moral development and use of AI",
      "The physical design standards for building hardware computer chips",
      "A license fee paid to software developers"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 44,
    chapter: "Chapter 3: Statistical Data",
    topic: "Bias",
    question: "What is 'AI Bias'?",
    options: [
      "When an AI system operates at speeds faster than a normal CPU",
      "Systematic and unfair prejudice in AI outputs caused by biased training data or flawed algorithms",
      "The capacity of an AI system to save backup files automatically",
      "The price difference between local and cloud servers"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 45,
    chapter: "Chapter 3: Statistical Data",
    topic: "Bias",
    question: "Why might a face recognition AI fail to recognize certain people of diverse backgrounds?",
    options: [
      "Because the camera does not have high resolutions",
      "Because the model was trained on a biased dataset that lacked diverse representation",
      "Because the system runs on local servers instead of the cloud",
      "Because diversity cannot be captured by digital images"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 46,
    chapter: "Chapter 3: Statistical Data",
    topic: "Errors",
    question: "In AI, what is a 'False Positive'?",
    options: [
      "An error where the AI incorrectly predicts the presence of a condition when it does not exist",
      "A correct prediction made by the AI that is celebrated by users",
      "A mathematical variable that can only hold negative values",
      "When the AI system shuts down due to high temperature warnings"
    ],
    answer: 0,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 47,
    chapter: "Chapter 3: Statistical Data",
    topic: "Misuse of Data",
    question: "Which of the following is an ethical concern regarding data collection for training AI?",
    options: [
      "Using open-source software to edit pictures",
      "Collecting users' personal location data without their clear consent",
      "Compressing files to save hard drive space",
      "Translating database table names into different languages"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 48,
    chapter: "Chapter 3: Statistical Data",
    topic: "Real Life Uses",
    question: "How do streaming services (like Netflix or YouTube) use statistical data to recommend videos?",
    options: [
      "By randomizing video lists every hour for all users",
      "By analyzing your past viewing history and comparing it with similar users' statistics",
      "By hiring humans to watch what you are watching in real time",
      "By checking your computer monitor's refresh rate"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 49,
    chapter: "Chapter 3: Statistical Data",
    topic: "Ethics in AI",
    question: "The principle that AI decisions should be explainable and understandable to human users is known as:",
    options: [
      "AI Transparency",
      "AI Autonomy",
      "AI Velocity",
      "AI Complexity"
    ],
    answer: 0,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 50,
    chapter: "Chapter 3: Statistical Data",
    topic: "Errors",
    question: "If an AI medical scanner fails to detect a tumor that is actually present, what type of error is this?",
    options: [
      "False Positive",
      "False Negative",
      "True Positive",
      "True Negative"
    ],
    answer: 1,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 51,
    chapter: "Chapter 3: Statistical Data",
    topic: "Misuse of Data",
    question: "What is 'Data Privacy' in the age of AI?",
    options: [
      "The speed of encrypting files using local computers",
      "The right of individuals to control how their personal data is collected, stored, and used by AI systems",
      "The total price of data subscriptions in a country",
      "Preventing children from playing video games online"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 52,
    chapter: "Chapter 3: Statistical Data",
    topic: "Bias",
    question: "Which type of bias occurs when the data used to train an AI reflects existing human prejudices in society?",
    options: [
      "Historical Bias",
      "Hardware Bias",
      "Selection Bias",
      "Format Bias"
    ],
    answer: 0,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 53,
    chapter: "Chapter 3: Statistical Data",
    topic: "Real Life Uses",
    question: "In automated sports analytics, what statistical data is most useful for predicting a player's performance?",
    options: [
      "The color of their jersey during games",
      "Historical game statistics, physical health metrics, and previous scores",
      "The size of the sports stadium audience",
      "The social media followers of the team owner"
    ],
    answer: 1,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 54,
    chapter: "Chapter 3: Statistical Data",
    topic: "Ethics in AI",
    question: "Why is 'Fairness' a key ethical principle in AI algorithms?",
    options: [
      "To ensure that AI decisions do not discriminate against individuals or groups based on race, gender, or age",
      "To make sure that all AI systems cost the same amount of money",
      "To guarantee that AI models always run on green renewable energy",
      "To allow all computer programs to run at the same speed"
    ],
    answer: 0,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 55,
    chapter: "Chapter 3: Statistical Data",
    topic: "Misuse of Data",
    question: "What is a 'Deepfake'?",
    options: [
      "A database table with millions of blank rows",
      "AI-generated realistic media (images, audio, or video) used to make someone appear to do or say something they did not",
      "A high-quality graphics card used for VR rendering",
      "A virus that deletes all files on a network server"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 56,
    chapter: "Chapter 3: Statistical Data",
    topic: "Ethics in AI",
    question: "If an autonomous delivery drone causes property damage, who is ethically and legally accountable? This question addresses the problem of:",
    options: [
      "Storage Allocation",
      "Accountability and Liability in AI",
      "Antivirus Configuration",
      "Graphics Processing Speed"
    ],
    answer: 1,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 57,
    chapter: "Chapter 3: Statistical Data",
    topic: "Errors",
    question: "When an AI model performs exceptionally well on its training data but fails to generalize to new, unseen data, it is called:",
    options: [
      "Overfitting",
      "Underfitting",
      "Tokenization",
      "Data Normalization"
    ],
    answer: 0,
    xp: 25,
    difficulty: "Hard"
  },
  {
    id: 58,
    chapter: "Chapter 3: Statistical Data",
    topic: "Real Life Uses",
    question: "In online shopping, statistical data is used by AI to detect fraud by identifying:",
    options: [
      "Unusual transactions that deviate from a customer's typical buying behavior statistics",
      "The brand of the computer being used to shop",
      "Items that have been added to the wish list but not purchased",
      "The age of the customer's shopping account profile"
    ],
    answer: 0,
    xp: 15,
    difficulty: "Easy"
  },
  {
    id: 59,
    chapter: "Chapter 3: Statistical Data",
    topic: "Bias",
    question: "Which of the following is a way to reduce bias in AI systems?",
    options: [
      "Using only a single source of training data",
      "Ensuring diverse, representative datasets and conducting regular algorithmic audits",
      "Increasing the CPU clock speed of the hosting server",
      "Preventing users from giving feedback on errors"
    ],
    answer: 1,
    xp: 20,
    difficulty: "Medium"
  },
  {
    id: 60,
    chapter: "Chapter 3: Statistical Data",
    topic: "Ethics in AI",
    question: "What does the ethical term 'Human-in-the-Loop' mean?",
    options: [
      "Ensuring humans are physically wired to the computer servers",
      "Designing AI systems where human judgment is involved in critical decision-making processes",
      "A loop structure in programming languages like Python",
      "A robotic assembly line where humans work alongside robotic arms"
    ],
    answer: 1,
    xp: 25,
    difficulty: "Hard"
  }
];
