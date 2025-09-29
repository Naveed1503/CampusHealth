// Sample data for demonstration purposes
const sampleUsers = [
  {
    studentId: 'STU001',
    email: 'rajesh.kumar@university.edu',
    password: 'password123',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    phone: '+91-9876543210',
    dateOfBirth: '2000-05-15',
    gender: 'male',
    department: 'Computer Science',
    yearOfStudy: '3rd Year',
    preferredLanguage: 'hi',
    role: 'student',
    isActive: true
  },
  {
    studentId: 'STU002',
    email: 'priya.sharma@university.edu',
    password: 'password123',
    firstName: 'Priya',
    lastName: 'Sharma',
    phone: '+91-9876543211',
    dateOfBirth: '2001-08-22',
    gender: 'female',
    department: 'Psychology',
    yearOfStudy: '2nd Year',
    preferredLanguage: 'en',
    role: 'student',
    isActive: true
  },
  {
    studentId: 'STU003',
    email: 'arun.nair@university.edu',
    password: 'password123',
    firstName: 'Arun',
    lastName: 'Nair',
    phone: '+91-9876543212',
    dateOfBirth: '1999-12-10',
    gender: 'male',
    department: 'Engineering',
    yearOfStudy: '4th Year',
    preferredLanguage: 'ta',
    role: 'student',
    isActive: true
  },
  {
    studentId: 'COUN001',
    email: 'dr.smith@university.edu',
    password: 'password123',
    firstName: 'Dr. Sarah',
    lastName: 'Smith',
    phone: '+91-9876543213',
    department: 'Psychology',
    yearOfStudy: 'PhD',
    role: 'counselor',
    isActive: true
  },
  {
    studentId: 'COUN002',
    email: 'dr.patel@university.edu',
    password: 'password123',
    firstName: 'Dr. Amit',
    lastName: 'Patel',
    phone: '+91-9876543214',
    department: 'Student Welfare',
    yearOfStudy: 'PhD',
    role: 'counselor',
    isActive: true
  },
  {
    studentId: 'ADMIN001',
    email: 'admin@university.edu',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    department: 'Administration',
    yearOfStudy: 'PhD',
    role: 'admin',
    isActive: true
  }
];

const sampleResources = [
  {
    title: 'Understanding Anxiety: A Student\'s Guide',
    description: 'A comprehensive guide to understanding anxiety and its impact on student life.',
    content: 'Anxiety is a normal human emotion that everyone experiences from time to time...',
    type: 'article',
    category: 'anxiety',
    language: 'en',
    difficulty: 'beginner',
    duration: 10,
    author: 'Dr. Sarah Smith',
    source: 'internal',
    isActive: true,
    isApproved: true,
    tags: ['anxiety', 'students', 'mental-health'],
    culturalContext: 'universal'
  },
  {
    title: 'चिंता को समझना: छात्रों के लिए गाइड',
    description: 'चिंता को समझने और छात्र जीवन पर इसके प्रभाव की व्यापक गाइड।',
    content: 'चिंता एक सामान्य मानवीय भावना है जिसे हर कोई समय-समय पर अनुभव करता है...',
    type: 'article',
    category: 'anxiety',
    language: 'hi',
    difficulty: 'beginner',
    duration: 10,
    author: 'Dr. Amit Patel',
    source: 'internal',
    isActive: true,
    isApproved: true,
    tags: ['anxiety', 'students', 'mental-health', 'hindi'],
    culturalContext: 'indian'
  },
  {
    title: '5-Minute Breathing Exercise',
    description: 'A quick and effective breathing exercise to reduce stress and anxiety.',
    content: 'This simple breathing exercise can be done anywhere, anytime...',
    type: 'exercise',
    category: 'mindfulness',
    language: 'en',
    difficulty: 'beginner',
    duration: 5,
    author: 'Dr. Sarah Smith',
    source: 'internal',
    isActive: true,
    isApproved: true,
    tags: ['breathing', 'stress-relief', 'mindfulness'],
    culturalContext: 'universal'
  },
  {
    title: 'Managing Academic Stress',
    description: 'Practical strategies for dealing with academic pressure and stress.',
    content: 'Academic stress is common among students, but there are effective ways to manage it...',
    type: 'article',
    category: 'stress',
    language: 'en',
    difficulty: 'intermediate',
    duration: 15,
    author: 'Dr. Amit Patel',
    source: 'internal',
    isActive: true,
    isApproved: true,
    tags: ['academic-stress', 'study-tips', 'stress-management'],
    culturalContext: 'universal'
  }
];

const sampleForumPosts = [
  {
    title: 'Feeling overwhelmed with studies',
    content: 'I\'ve been feeling really overwhelmed with my studies lately. The pressure is getting to me and I don\'t know how to cope. Has anyone else felt this way?',
    category: 'academic',
    tags: ['studies', 'pressure', 'overwhelmed'],
    language: 'en',
    culturalContext: 'universal',
    authorId: 'STU001',
    isAnonymous: false,
    status: 'active',
    isApproved: true
  },
  {
    title: 'पढ़ाई में तनाव महसूस कर रहा हूं',
    content: 'मैं पिछले कुछ दिनों से पढ़ाई में बहुत तनाव महसूस कर रहा हूं। दबाव बहुत ज्यादा हो गया है और मुझे नहीं पता कि कैसे सामना करूं। क्या किसी और ने भी ऐसा महसूस किया है?',
    category: 'academic',
    tags: ['studies', 'pressure', 'overwhelmed', 'hindi'],
    language: 'hi',
    culturalContext: 'indian',
    authorId: 'STU002',
    isAnonymous: true,
    status: 'active',
    isApproved: true
  },
  {
    title: 'Success story: How I overcame anxiety',
    content: 'I wanted to share my journey of overcoming anxiety. It wasn\'t easy, but with the right support and techniques, I was able to manage it effectively...',
    category: 'success-stories',
    tags: ['anxiety', 'recovery', 'success', 'motivation'],
    language: 'en',
    culturalContext: 'universal',
    authorId: 'STU003',
    isAnonymous: false,
    status: 'active',
    isApproved: true
  }
];

const sampleScreenings = [
  {
    userId: 'STU001',
    type: 'PHQ-9',
    responses: [
      { questionId: 'q1', questionText: 'Little interest or pleasure in doing things', response: 2 },
      { questionId: 'q2', questionText: 'Feeling down, depressed, or hopeless', response: 1 },
      { questionId: 'q3', questionText: 'Trouble falling or staying asleep', response: 1 },
      { questionId: 'q4', questionText: 'Feeling tired or having little energy', response: 2 },
      { questionId: 'q5', questionText: 'Poor appetite or overeating', response: 0 },
      { questionId: 'q6', questionText: 'Feeling bad about yourself', response: 1 },
      { questionId: 'q7', questionText: 'Trouble concentrating', response: 1 },
      { questionId: 'q8', questionText: 'Moving or speaking slowly', response: 0 },
      { questionId: 'q9', questionText: 'Thoughts of self-harm', response: 0 }
    ],
    totalScore: 8,
    severity: 'mild',
    recommendations: ['self-help', 'peer-support'],
    isCompleted: true,
    completedAt: new Date(),
    isAnonymous: false
  },
  {
    userId: 'STU002',
    type: 'GAD-7',
    responses: [
      { questionId: 'q1', questionText: 'Feeling nervous, anxious, or on edge', response: 2 },
      { questionId: 'q2', questionText: 'Not being able to stop worrying', response: 1 },
      { questionId: 'q3', questionText: 'Worrying too much about different things', response: 2 },
      { questionId: 'q4', questionText: 'Trouble relaxing', response: 1 },
      { questionId: 'q5', questionText: 'Being so restless it\'s hard to sit still', response: 0 },
      { questionId: 'q6', questionText: 'Becoming easily annoyed or irritable', response: 1 },
      { questionId: 'q7', questionText: 'Feeling afraid something awful might happen', response: 1 }
    ],
    totalScore: 8,
    severity: 'mild',
    recommendations: ['self-help', 'peer-support'],
    isCompleted: true,
    completedAt: new Date(),
    isAnonymous: false
  }
];

const sampleAppointments = [
  {
    studentId: 'STU001',
    counselorId: 'COUN001',
    appointmentType: 'individual',
    scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    duration: 60,
    location: 'counseling-center',
    reason: 'Feeling overwhelmed with studies and need guidance',
    priority: 'normal',
    status: 'scheduled',
    isAnonymous: false
  },
  {
    studentId: 'STU002',
    counselorId: 'COUN002',
    appointmentType: 'individual',
    scheduledDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    duration: 60,
    location: 'online',
    reason: 'Anxiety management and coping strategies',
    priority: 'high',
    status: 'confirmed',
    isAnonymous: true
  }
];

const sampleChatSessions = [
  {
    userId: 'STU001',
    sessionId: 'session_001',
    messages: [
      {
        role: 'assistant',
        content: 'Hello! I\'m here to support you. How are you feeling today?',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
      },
      {
        role: 'user',
        content: 'I\'ve been feeling really stressed about my exams',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 60000) // 1 minute later
      },
      {
        role: 'assistant',
        content: 'I understand you\'re feeling stressed about exams. That\'s completely normal. Let\'s work through some strategies together. What specific aspects of your exams are causing you the most stress?',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 120000) // 2 minutes later
      }
    ],
    context: {
      currentMood: 'stressed',
      activeConcerns: ['academic-stress', 'exams'],
      preferredLanguage: 'en',
      sessionGoals: ['stress-management']
    },
    status: 'active',
    escalationLevel: 'none',
    isAnonymous: false,
    startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
  }
];

module.exports = {
  sampleUsers,
  sampleResources,
  sampleForumPosts,
  sampleScreenings,
  sampleAppointments,
  sampleChatSessions
};
