// Sentiment Analysis Helper
export const analyzeSentiment = (
  text: string,
): "positive" | "neutral" | "negative" => {
  const positiveWords = [
    "senang",
    "bahagia",
    "gembira",
    "suka",
    "bagus",
    "hebat",
    "mantap",
    "keren",
    "awesome",
    "luar biasa",
    "fantastis",
    "sempurna",
    "indah",
    "menyenangkan",
  ];
  const negativeWords = [
    "sedih",
    "sedih",
    "stres",
    "khawatir",
    "takut",
    "cemas",
    "marah",
    "kesal",
    "benci",
    "jelek",
    "buruk",
    "tertekan",
    "depresi",
    "kecewa",
  ];

  const lowerText = text.toLowerCase();
  let positiveCount = 0;
  let negativeCount = 0;

  positiveWords.forEach((word) => {
    if (lowerText.includes(word)) positiveCount++;
  });

  negativeWords.forEach((word) => {
    if (lowerText.includes(word)) negativeCount++;
  });

  if (positiveCount > negativeCount) return "positive";
  if (negativeCount > positiveCount) return "negative";
  return "neutral";
};

// Dummy Data - Students
export const studentsData = [
  {
    id: 1,
    name: "Ahmad Rizki",
    email: "ahmad.rizki@student.com",
    role: "siswa",
    mood: "happy",
    moodPercentage: 85,
    streak: 5,
  },
  {
    id: 2,
    name: "Siti Nur",
    email: "siti.nur@student.com",
    role: "siswa",
    mood: "neutral",
    moodPercentage: 60,
    streak: 2,
  },
  {
    id: 3,
    name: "Budi Santoso",
    email: "budi.santoso@student.com",
    role: "siswa",
    mood: "stressed",
    moodPercentage: 30,
    streak: 0,
  },
];

// Weekly Mood Data
export const weeklyMoodData = [
  { day: "Sen", value: 65, sentiment: "neutral" },
  { day: "Sel", value: 72, sentiment: "positive" },
  { day: "Rab", value: 60, sentiment: "neutral" },
  { day: "Kam", value: 85, sentiment: "positive" },
  { day: "Jum", value: 75, sentiment: "positive" },
  { day: "Sab", value: 80, sentiment: "positive" },
  { day: "Min", value: 70, sentiment: "neutral" },
];

// Monthly Mood Data
export const monthlyMoodData = [
  { week: "W1", value: 65 },
  { week: "W2", value: 70 },
  { week: "W3", value: 75 },
  { week: "W4", value: 80 },
];

// Jurnal Entries
export const jurnalEntries = [
  {
    id: 1,
    date: "2024-01-15",
    content:
      "Hari ini saya merasa sangat senang karena mendapat nilai bagus di ulangan matematika. Teman-teman juga ikut merayakan kesuksesan saya.",
    sentiment: "positive",
    emotion: "Happy",
  },
  {
    id: 2,
    date: "2024-01-14",
    content:
      "Agak khawatir dengan ujian besok, tapi saya sudah belajar keras. Semoga hasilnya memuaskan.",
    sentiment: "neutral",
    emotion: "Anxious",
  },
  {
    id: 3,
    date: "2024-01-13",
    content:
      "Hari yang melelahkan. Ada banyak tugas dan saya merasa tertekan dengan deadline yang mendekat.",
    sentiment: "negative",
    emotion: "Stressed",
  },
];

// Chatbot Responses
export const chatbotResponses: Record<string, string[]> = {
  greeting: [
    "Halo! Aku EduMind, bagaimana kabarmu hari ini? 😊",
    "Hai teman! Apa yang bisa aku bantu? 💙",
    "Selamat datang! Mari kita cerita tentang perasaanmu hari ini 🌟",
  ],
  stressed: [
    "Sepertinya kamu sedang merasa tertekan. Itu wajar kok! Mau cerita lebih banyak tentang apa yang kamu rasakan?",
    "Stres adalah bagian dari kehidupan, tapi jangan lupa istirahat yang cukup ya! Ada yang bisa aku bantu? 💙",
    "Saya dengar kamu sedang mengalami tekanan. Coba ambil napas dalam-dalam dan ceritakan apa yang terjadi.",
  ],
  anxious: [
    "Kecemasan itu normal, tapi jangan biarkan itu menguasai pikiran kamu. Apa yang membuat kamu khawatir?",
    "Aku mengerti rasa khawatirmu. Coba fokus pada hal yang bisa kamu kontrol sekarang. 🌈",
    "Apakah ada sesuatu yang spesifik yang membuat kamu gelisah? Mari kita pikirkan bersama.",
  ],
  happy: [
    "Wah, kelihatannya kamu sedang dalam mood yang bagus! Apa yang membuat harimu menyenangkan? 🌟",
    "Senang mendengar kamu bahagia! Cerita dong, apa yang terjadi? 😊",
    "Energi positifmu luar biasa! Mari kita rayakan momen ini bersama. 🎉",
  ],
  default: [
    "Itu menarik! Bisa cerita lebih detail? Aku ingin memahami perasaanmu dengan lebih baik 💙",
    "Saya dengarkan... Bagaimana perasaanmu tentang itu?",
    "Hmm, cerita lanjutannya dong! Aku ingin tahu lebih banyak 👂",
  ],
};

// EduNews Articles
export const eduNewsArticles = [
  {
    id: 1,
    title: "5 Cara Mengatasi Stres Saat Ujian",
    description:
      "Ujian bisa membuat stres. Pelajari teknik praktis untuk tetap tenang dan fokus saat menghadapi ujian.",
    content:
      "Ujian adalah bagian dari kehidupan siswa. Berikut 5 cara efektif: 1) Persiapan matang, 2) Tidur cukup, 3) Olahraga ringan, 4) Meditasi, 5) Berbicara dengan teman.",
    date: "2024-01-10",
    category: "Tips",
    image: "📚",
  },
  {
    id: 2,
    title: "Kesehatan Mental Remaja di Era Digital",
    description:
      "Bagaimana media sosial mempengaruhi kesehatan mental remaja dan cara mengatasinya dengan sehat.",
    content:
      "Media sosial membawa dampak positif dan negatif bagi remaja. Penting untuk memahami batas penggunaan yang sehat dan menjaga kesejahteraan mental Anda.",
    date: "2024-01-09",
    category: "Edukasi",
    image: "📱",
  },
  {
    id: 3,
    title: "Pentingnya Self-Care untuk Siswa",
    description:
      "Self-care bukan hanya perawatan diri, tapi juga investasi untuk kesehatan mental Anda.",
    content:
      "Self-care adalah tindakan merawat diri sendiri secara fisik, mental, dan emosional. Ini bisa sesederhana tidur cukup, makan makanan bergizi, atau melakukan hobi yang Anda sukai.",
    date: "2024-01-08",
    category: "Tips",
    image: "💆",
  },
  {
    id: 4,
    title: "Teman Sebagai Dukungan Emosional",
    description:
      "Peranan teman dalam mendukung kesehatan mental Anda sangat penting.",
    content:
      "Teman-teman dapat menjadi sumber dukungan emosional yang kuat. Jangan ragu untuk berbagi perasaan dan mendengarkan mereka juga. Hubungan yang baik dengan teman dapat meningkatkan kesejahteraan Anda.",
    date: "2024-01-07",
    category: "Edukasi",
    image: "👥",
  },
];

// Class Analysis Data (untuk Dashboard Guru)
export const classAnalysisData = {
  totalStudents: 32,
  happyStudents: 18,
  neutralStudents: 10,
  stressedStudents: 4,
  trends: [
    { day: "Sen", percentage: 62 },
    { day: "Sel", percentage: 68 },
    { day: "Rab", percentage: 65 },
    { day: "Kam", percentage: 72 },
    { day: "Jum", percentage: 78 },
    { day: "Sab", percentage: 75 },
    { day: "Min", percentage: 70 },
  ],
  atRiskStudents: [
    {
      id: 3,
      name: "Budi Santoso",
      riskLevel: "high",
      lastMood: "stressed",
      email: "budi.santoso@student.com",
    },
    {
      id: 5,
      name: "Andi Wijaya",
      riskLevel: "medium",
      lastMood: "anxious",
      email: "andi.wijaya@student.com",
    },
    {
      id: 7,
      name: "Dewi Lestari",
      riskLevel: "medium",
      lastMood: "sad",
      email: "dewi.lestari@student.com",
    },
  ],
};
