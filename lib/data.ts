// Mock data for the mental health support platform

export interface Resource {
  id: string
  title: string
  description: string
  category: "anxiety" | "depression" | "stress" | "relationships" | "self-care" | "academic"
  type: "article" | "video" | "guide" | "exercise"
  readTime: string
  featured: boolean
}

export interface Therapist {
  id: string
  name: string
  title: string
  specializations: string[]
  rating: number
  reviewCount: number
  availability: string[]
  avatar: string
  bio: string
}

export interface Session {
  id: string
  therapistId: string
  therapistName: string
  date: string
  time: string
  status: "upcoming" | "completed" | "cancelled"
  type: "individual" | "group"
  notes?: string
}

export interface SupportGroup {
  id: string
  name: string
  description: string
  category: string
  memberCount: number
  maxMembers: number
  nextMeeting: string
  schedule: string
  facilitator: string
  isJoined: boolean
}

export interface ForumPost {
  id: string
  author: string
  authorAvatar: string
  title: string
  content: string
  category: string
  likes: number
  replies: number
  createdAt: string
  isAnonymous: boolean
}

export interface ForumReply {
  id: string
  postId: string
  author: string
  authorAvatar: string
  content: string
  likes: number
  createdAt: string
  isAnonymous: boolean
}

export const resources: Resource[] = [
  {
    id: "r1",
    title: "Understanding and Managing Exam Anxiety",
    description: "Learn evidence-based techniques to manage test anxiety, including breathing exercises, cognitive restructuring, and study strategies that build confidence.",
    category: "anxiety",
    type: "guide",
    readTime: "8 min read",
    featured: true,
  },
  {
    id: "r2",
    title: "Building Healthy Sleep Habits",
    description: "Discover how sleep impacts mental health and learn practical strategies to improve your sleep quality as a student.",
    category: "self-care",
    type: "article",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: "r3",
    title: "Mindfulness Meditation for Beginners",
    description: "A step-by-step guided meditation series designed specifically for students new to mindfulness practice.",
    category: "stress",
    type: "video",
    readTime: "15 min watch",
    featured: true,
  },
  {
    id: "r4",
    title: "Coping with Academic Burnout",
    description: "Recognize the signs of burnout and learn recovery strategies to regain your motivation and well-being.",
    category: "academic",
    type: "article",
    readTime: "6 min read",
    featured: false,
  },
  {
    id: "r5",
    title: "Navigating Homesickness in College",
    description: "Practical advice for managing feelings of homesickness and building new connections on campus.",
    category: "relationships",
    type: "guide",
    readTime: "7 min read",
    featured: false,
  },
  {
    id: "r6",
    title: "Understanding Depression: Signs and Support",
    description: "Learn to identify symptoms of depression and discover support resources available to you as a student.",
    category: "depression",
    type: "article",
    readTime: "10 min read",
    featured: false,
  },
  {
    id: "r7",
    title: "5-Minute Stress Relief Exercises",
    description: "Quick exercises you can do between classes to reduce stress and improve focus.",
    category: "stress",
    type: "exercise",
    readTime: "5 min",
    featured: false,
  },
  {
    id: "r8",
    title: "Building Meaningful Friendships in College",
    description: "Tips and strategies for developing authentic connections and building a supportive social circle.",
    category: "relationships",
    type: "guide",
    readTime: "8 min read",
    featured: false,
  },
  {
    id: "r9",
    title: "Journaling for Mental Health",
    description: "Explore different journaling techniques that can help process emotions and boost mental clarity.",
    category: "self-care",
    type: "exercise",
    readTime: "6 min read",
    featured: false,
  },
  {
    id: "r10",
    title: "Managing Social Anxiety on Campus",
    description: "Strategies to help you navigate social situations with more confidence and less worry.",
    category: "anxiety",
    type: "article",
    readTime: "7 min read",
    featured: false,
  },
]

export const therapists: Therapist[] = [
  {
    id: "t1",
    name: "Dr. Sarah Chen",
    title: "Licensed Clinical Psychologist",
    specializations: ["Anxiety", "Depression", "Academic Stress"],
    rating: 4.9,
    reviewCount: 127,
    availability: ["Mon 10am-4pm", "Wed 10am-4pm", "Fri 10am-2pm"],
    avatar: "SC",
    bio: "Dr. Chen has over 12 years of experience working with university students. She specializes in cognitive-behavioral therapy and mindfulness-based approaches.",
  },
  {
    id: "t2",
    name: "Dr. Michael Torres",
    title: "Licensed Professional Counselor",
    specializations: ["Relationships", "Self-Esteem", "Grief"],
    rating: 4.8,
    reviewCount: 95,
    availability: ["Tue 9am-5pm", "Thu 9am-5pm"],
    avatar: "MT",
    bio: "Dr. Torres brings a warm, empathetic approach to counseling. He focuses on helping students build resilience and navigate life transitions.",
  },
  {
    id: "t3",
    name: "Dr. Amara Osei",
    title: "Clinical Social Worker",
    specializations: ["Cultural Identity", "Stress Management", "Trauma"],
    rating: 4.9,
    reviewCount: 83,
    availability: ["Mon 1pm-6pm", "Wed 1pm-6pm", "Fri 9am-1pm"],
    avatar: "AO",
    bio: "Dr. Osei specializes in culturally sensitive therapeutic practices and helps students explore identity, belonging, and well-being.",
  },
  {
    id: "t4",
    name: "Dr. James Whitfield",
    title: "Licensed Marriage and Family Therapist",
    specializations: ["Family Issues", "LGBTQ+ Support", "Anxiety"],
    rating: 4.7,
    reviewCount: 62,
    availability: ["Tue 10am-4pm", "Thu 10am-4pm", "Sat 9am-12pm"],
    avatar: "JW",
    bio: "Dr. Whitfield creates a safe, affirming space for students to explore their experiences and develop healthy coping strategies.",
  },
]

export const sessions: Session[] = [
  {
    id: "s1",
    therapistId: "t1",
    therapistName: "Dr. Sarah Chen",
    date: "2026-03-03",
    time: "10:00 AM",
    status: "upcoming",
    type: "individual",
  },
  {
    id: "s2",
    therapistId: "t2",
    therapistName: "Dr. Michael Torres",
    date: "2026-02-20",
    time: "2:00 PM",
    status: "completed",
    type: "individual",
    notes: "Discussed stress management techniques. Follow-up on journaling exercise.",
  },
  {
    id: "s3",
    therapistId: "t3",
    therapistName: "Dr. Amara Osei",
    date: "2026-02-15",
    time: "3:00 PM",
    status: "completed",
    type: "individual",
    notes: "Explored cultural identity and belonging. Good progress on self-affirmation.",
  },
  {
    id: "s4",
    therapistId: "t1",
    therapistName: "Dr. Sarah Chen",
    date: "2026-03-10",
    time: "11:00 AM",
    status: "upcoming",
    type: "individual",
  },
]

export const supportGroups: SupportGroup[] = [
  {
    id: "g1",
    name: "Anxiety Support Circle",
    description: "A safe space for students experiencing anxiety to share experiences, learn coping strategies, and support each other.",
    category: "Anxiety",
    memberCount: 18,
    maxMembers: 25,
    nextMeeting: "2026-03-04 6:00 PM",
    schedule: "Every Tuesday, 6:00 PM - 7:30 PM",
    facilitator: "Dr. Sarah Chen",
    isJoined: true,
  },
  {
    id: "g2",
    name: "Mindfulness & Meditation",
    description: "Practice mindfulness and meditation techniques in a group setting. All experience levels welcome.",
    category: "Wellness",
    memberCount: 22,
    maxMembers: 30,
    nextMeeting: "2026-03-05 5:00 PM",
    schedule: "Every Wednesday, 5:00 PM - 6:00 PM",
    facilitator: "Dr. Amara Osei",
    isJoined: false,
  },
  {
    id: "g3",
    name: "International Student Connect",
    description: "A community for international students to connect, share experiences, and navigate cultural adjustment together.",
    category: "Community",
    memberCount: 15,
    maxMembers: 20,
    nextMeeting: "2026-03-06 7:00 PM",
    schedule: "Every Thursday, 7:00 PM - 8:30 PM",
    facilitator: "Dr. Amara Osei",
    isJoined: false,
  },
  {
    id: "g4",
    name: "Grief & Loss Support",
    description: "A compassionate space for students processing grief and loss. Facilitated by an experienced counselor.",
    category: "Support",
    memberCount: 8,
    maxMembers: 15,
    nextMeeting: "2026-03-03 4:00 PM",
    schedule: "Every Monday, 4:00 PM - 5:30 PM",
    facilitator: "Dr. Michael Torres",
    isJoined: false,
  },
  {
    id: "g5",
    name: "Academic Stress Busters",
    description: "Learn and practice stress management techniques specific to academic pressures and deadlines.",
    category: "Academic",
    memberCount: 20,
    maxMembers: 25,
    nextMeeting: "2026-03-07 3:00 PM",
    schedule: "Every Friday, 3:00 PM - 4:00 PM",
    facilitator: "Dr. James Whitfield",
    isJoined: true,
  },
]

export const forumPosts: ForumPost[] = [
  {
    id: "p1",
    author: "Alex M.",
    authorAvatar: "AM",
    title: "Tips that helped me manage my exam anxiety",
    content: "Hey everyone, I wanted to share some techniques that have really helped me with exam anxiety this semester. First, I started doing the 4-7-8 breathing technique before each exam. Breathe in for 4 seconds, hold for 7, exhale for 8. It really calms the nervous system. Second, I stopped cramming the night before and instead reviewed my notes in the morning. Getting a full night's sleep made a huge difference in my focus and recall. Third, I started reframing my thoughts. Instead of thinking 'I'm going to fail,' I tell myself 'I've prepared and I'll do my best.' It sounds simple but it shifts your whole mindset. Hope this helps someone!",
    category: "Anxiety",
    likes: 42,
    replies: 15,
    createdAt: "2026-02-24",
    isAnonymous: false,
  },
  {
    id: "p2",
    author: "Anonymous",
    authorAvatar: "?",
    title: "Feeling overwhelmed with everything",
    content: "I don't even know where to start. Between classes, work, and trying to maintain relationships, I feel like I'm drowning. I can't remember the last time I felt genuinely happy or relaxed. I know I should probably talk to someone but it feels like admitting defeat. Has anyone else felt this way? How did you start getting help?",
    category: "Depression",
    likes: 67,
    replies: 28,
    createdAt: "2026-02-23",
    isAnonymous: true,
  },
  {
    id: "p3",
    author: "Jordan K.",
    authorAvatar: "JK",
    title: "My experience with campus counseling",
    content: "I was really nervous about scheduling my first counseling session on campus, but I wanted to share my positive experience to encourage others. The intake process was simple, the staff was incredibly welcoming, and my counselor made me feel safe from the very first session. We started with just talking about what brought me in, and gradually worked on specific strategies. No judgment, no pressure. If you're on the fence about trying it, I really encourage you to take that first step.",
    category: "Support",
    likes: 55,
    replies: 12,
    createdAt: "2026-02-22",
    isAnonymous: false,
  },
  {
    id: "p4",
    author: "Sam R.",
    authorAvatar: "SR",
    title: "Meditation app recommendations?",
    content: "I've been wanting to start a meditation practice but feel overwhelmed by all the options out there. Does anyone have recommendations for meditation apps that are good for complete beginners? Bonus points if they have a student discount. Also, has anyone tried the campus meditation group? What's it like?",
    category: "Wellness",
    likes: 23,
    replies: 19,
    createdAt: "2026-02-21",
    isAnonymous: false,
  },
  {
    id: "p5",
    author: "Anonymous",
    authorAvatar: "?",
    title: "Dealing with imposter syndrome in grad school",
    content: "I'm in my first year of grad school and I constantly feel like I don't belong here. Everyone around me seems so smart and confident, and I keep waiting for someone to realize I'm not good enough. I know intellectually that I earned my spot, but emotionally I can't shake this feeling. Any grad students out there dealing with the same thing?",
    category: "Academic",
    likes: 89,
    replies: 34,
    createdAt: "2026-02-20",
    isAnonymous: true,
  },
  {
    id: "p6",
    author: "Taylor W.",
    authorAvatar: "TW",
    title: "Starting a self-care routine that actually sticks",
    content: "After years of failed New Year's resolutions, I finally found a self-care routine that works for me. The key was starting tiny. I committed to just 5 minutes of journaling each morning and 10 minutes of stretching before bed. Once those became habits (took about 3 weeks), I added a 15-minute walk. Now, three months later, I have a full routine that I actually look forward to. The trick is to not try to overhaul your entire life at once.",
    category: "Self-Care",
    likes: 38,
    replies: 9,
    createdAt: "2026-02-19",
    isAnonymous: false,
  },
]

export const forumReplies: ForumReply[] = [
  {
    id: "reply1",
    postId: "p1",
    author: "Maya L.",
    authorAvatar: "ML",
    content: "Thank you for sharing this! The 4-7-8 breathing technique is a game changer. I also want to add that progressive muscle relaxation before an exam helps me a lot. You tense each muscle group for 5 seconds then release. It physically releases the tension.",
    likes: 12,
    createdAt: "2026-02-24",
    isAnonymous: false,
  },
  {
    id: "reply2",
    postId: "p1",
    author: "Chris D.",
    authorAvatar: "CD",
    content: "The sleep tip is so underrated! I used to pull all-nighters and my performance was terrible. Now I stop studying by 10 PM and my grades have actually improved.",
    likes: 8,
    createdAt: "2026-02-24",
    isAnonymous: false,
  },
  {
    id: "reply3",
    postId: "p2",
    author: "Jordan K.",
    authorAvatar: "JK",
    content: "I've been exactly where you are. Reaching out for help isn't admitting defeat - it's actually one of the bravest things you can do. I started with the campus counseling center and it changed my life. Please know you're not alone in this.",
    likes: 25,
    createdAt: "2026-02-23",
    isAnonymous: false,
  },
  {
    id: "reply4",
    postId: "p2",
    author: "Dr. Sarah Chen",
    authorAvatar: "SC",
    content: "Thank you for sharing your feelings here. What you're experiencing is more common than you might think. I'd encourage you to reach out to our counseling services - we're here to help, and the first step is often the hardest but most rewarding. You can schedule a session anytime through the platform.",
    likes: 31,
    createdAt: "2026-02-23",
    isAnonymous: false,
  },
]

// Admin stats
export const adminStats = {
  totalStudents: 1247,
  activeSessionsThisWeek: 86,
  resourcesPublished: 48,
  supportGroupsActive: 5,
  averageRating: 4.8,
  newStudentsThisMonth: 62,
  completedSessionsThisMonth: 312,
  pendingApprovals: 3,
}

export const categoryColors: Record<string, string> = {
  anxiety: "bg-amber-100 text-amber-800",
  depression: "bg-blue-100 text-blue-800",
  stress: "bg-red-100 text-red-800",
  relationships: "bg-pink-100 text-pink-800",
  "self-care": "bg-green-100 text-green-800",
  academic: "bg-indigo-100 text-indigo-800",
  Anxiety: "bg-amber-100 text-amber-800",
  Depression: "bg-blue-100 text-blue-800",
  Wellness: "bg-green-100 text-green-800",
  Support: "bg-teal-100 text-teal-800",
  Community: "bg-cyan-100 text-cyan-800",
  Academic: "bg-indigo-100 text-indigo-800",
  "Self-Care": "bg-emerald-100 text-emerald-800",
}

export const typeIcons: Record<string, string> = {
  article: "FileText",
  video: "Play",
  guide: "BookOpen",
  exercise: "Dumbbell",
}
