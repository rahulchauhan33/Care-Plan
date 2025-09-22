import { CarePlan, Category, Task, TaskCategory, Testimonial, FeedItem, Coach } from './types';

export const TASKS: Task[] = [
    {
        id: 101,
        title: "Morning Smoothie Plan",
        subtitle: "Start your day with soaked almonds & a glass of warm water.",
        category: TaskCategory.NUTRITION,
        timeRequired: 10,
        description: "This simple recipe will boost your energy levels and provide essential vitamins to kickstart your metabolism.",
        steps: ["Gather ingredients: spinach, banana, protein powder, almond milk.", "Blend all ingredients until smooth.", "Pour into a glass and enjoy immediately."],
        whyItMatters: "A balanced breakfast improves focus and prevents mid-day crashes.",
        imageUrl: "https://picsum.photos/seed/smoothie/800/600"
    },
    {
        id: 102,
        title: "5-minute knee mobility warm-up",
        subtitle: "Gentle stretches to awaken your body.",
        category: TaskCategory.PHYSICAL,
        timeRequired: 5,
        description: "Follow a guided yoga session to improve flexibility, reduce stress, and connect with your body.",
        steps: ["Find a quiet space and roll out your mat.", "Follow the guided video for the full 15-minute flow.", "End with 1 minute of mindful breathing."],
        whyItMatters: "Regular stretching prevents injuries and improves posture.",
        imageUrl: "https://picsum.photos/seed/yoga/800/600"
    },
    {
        id: 103,
        title: "Journal Prompt",
        subtitle: "A 5-minute guided meditation for calm.",
        category: TaskCategory.MENTAL,
        timeRequired: 5,
        description: "This box breathing technique is scientifically proven to calm the nervous system and reduce anxiety.",
        steps: ["Sit in a comfortable position.", "Inhale for 4 seconds.", "Hold your breath for 4 seconds.", "Exhale for 4 seconds.", "Hold for 4 seconds. Repeat for 5 minutes."],
        whyItMatters: "Mindful breathing reduces cortisol levels and enhances mental clarity.",
        imageUrl: "https://picsum.photos/seed/breathe/800/600"
    },
    {
        id: 104,
        title: "Watch Sleep Healing Video",
        subtitle: "Learn the science of restorative sleep.",
        category: TaskCategory.CONTENT,
        timeRequired: 12,
        description: "This video explains the importance of sleep cycles and offers practical tips for improving your sleep quality.",
        steps: ["Find a comfortable place to watch.", "Take notes on key takeaways.", "Implement one new tip tonight."],
        whyItMatters: "Quality sleep is crucial for muscle repair, memory consolidation, and overall health.",
        imageUrl: "https://picsum.photos/seed/sleep/800/600"
    }
];

export const COACHES: Coach[] = [
    { name: 'Dr. Anjali Mehta', specialty: 'MD, Nutritionist', imageUrl: 'https://picsum.photos/seed/doc0/200/200' },
    { name: 'Dr. Vikram Singh', specialty: 'Physical Therapist', imageUrl: 'https://picsum.photos/seed/doc1/200/200' },
    { name: 'Dr. Priya Desai', specialty: 'Mental Wellness Coach', imageUrl: 'https://picsum.photos/seed/doc2/200/200' },
];

export const CARE_PLANS: CarePlan[] = [
    {
        id: 1,
        title: "Mindful Sleep Detox",
        subtitle: "7 days to better, deeper sleep.",
        tagline: "Reset your sleep cycle for more energetic days.",
        category: Category.MENTAL_WELLNESS,
        rating: 4.9,
        reviews: 240,
        price: 499,
        imageUrl: "https://picsum.photos/seed/sleepdetox/600/400",
        description: "Struggling with restless nights? This plan uses cognitive behavioral therapy techniques and mindfulness practices to reset your sleep cycle naturally.",
        benefits: [{icon: 'Bed', text: 'Deeper Sleep'}, {icon: 'Smile', text: 'Improved Mood'}, {icon: 'Zap', text: 'More Energy'}],
        whatYouGet: [
            { title: "Daily Tasks", description: "Guided meditations, sleep hygiene checklists, and personalized wind-down routines." },
            { title: "Weekly Check-ins", description: "Sync with our AI coach to analyze your sleep patterns and get personalized advice." },
            { title: "Exclusive Content", description: "Access a library of articles, podcasts, and calming music for better sleep." },
            { title: "Progress Tracking", description: "Monitor your sleep score, duration, and quality over time to see tangible results." },
        ],
        painPoints: [{icon: 'AlertTriangle', text: 'Tired of waking up groggy?'}, {icon: 'Coffee', text: 'Relying on caffeine to get through the day?'}, {icon: 'Moon', text: 'Struggling to fall asleep?'}],
        tasks: [TASKS[0], TASKS[1], TASKS[2], TASKS[3]],
        duration: "7 Days",
        focusAreas: ["Mindfulness", "Habit Formation", "Stress Reduction"],
        level: "Beginner",
        hasFreeTrial: true,
        coaches: [COACHES[0], COACHES[2]],
    },
    {
        id: 2,
        title: "Weight Reset Diet",
        subtitle: "A 21-day guided nutrition plan.",
        tagline: "Sustainable weight loss with delicious, whole foods.",
        category: Category.LIFESTYLE,
        rating: 4.8,
        reviews: 512,
        price: 999,
        imageUrl: "https://picsum.photos/seed/weightreset/600/400",
        description: "Kickstart your weight loss journey with a science-backed meal plan that focuses on whole foods, balanced macros, and sustainable habits.",
        benefits: [{icon: 'TrendingDown', text: 'Sustainable Weight Loss'}, {icon: 'Heart', text: 'Better Heart Health'}, {icon: 'Leaf', text: 'Clean Eating Habits'}],
        whatYouGet: [
            { title: "Daily Meal Plans", description: "Get daily recipes and meal plans tailored to your weight loss goals." },
            { title: "Grocery Lists", description: "Automated grocery lists to make your shopping trips quick and easy." },
            { title: "Nutritionist Access", description: "Chat with certified nutritionists to get your questions answered." },
        ],
        painPoints: [{icon: 'Frown', text: 'Confused by conflicting diet advice?'}, {icon: 'RefreshCw', text: 'Stuck in a weight loss plateau?'}, {icon: 'Clock', text: 'No time to plan healthy meals?'}],
        tasks: [TASKS[0], TASKS[1]],
        duration: "21 Days",
        focusAreas: ["Nutrition", "Meal Planning", "Metabolic Health"],
        level: "Intermediate",
        hasFreeTrial: false,
        coaches: [COACHES[0]],
    },
    {
        id: 3,
        title: "The PCOS Protocol",
        subtitle: "Manage symptoms naturally.",
        tagline: "A holistic approach to balancing hormones and well-being.",
        category: Category.WOMENS_HEALTH,
        rating: 4.9,
        reviews: 380,
        price: 799,
        imageUrl: "https://picsum.photos/seed/pcos/600/400",
        description: "A holistic plan to help you manage PCOS symptoms through targeted nutrition, fitness, and stress-management techniques.",
        benefits: [{icon: 'Activity', text: 'Hormone Balance'}, {icon: 'Droplet', text: 'Regulated Cycles'}, {icon: 'Smile', text: 'Reduced Symptoms'}],
        whatYouGet: [
            { title: "PCOS-Friendly Recipes", description: "Delicious recipes designed to help manage insulin resistance and inflammation." },
            { title: "Cycle Tracking", description: "An integrated journal to track your cycle and symptoms." },
            { title: "Guided Workouts", description: "Fitness routines tailored for hormone health and PCOS management." },
        ],
        painPoints: [{icon: 'AlertCircle', text: 'Frustrated with PCOS symptoms?'}, {icon: 'HelpCircle', text: 'Unsure what foods to eat?'}, {icon: 'Users', text: 'Feeling isolated in your journey?'}],
        tasks: [TASKS[1], TASKS[2]],
        duration: "8 Weeks",
        focusAreas: ["Hormone Health", "Nutrition", "Fitness"],
        level: "Beginner",
        hasFreeTrial: true,
        coaches: [COACHES[0], COACHES[1]],
    },
    {
        id: 4,
        title: "Alpha Testosterone Reset",
        subtitle: "Optimize your male hormones.",
        tagline: "Boost energy, performance, and vitality naturally.",
        category: Category.MENS_HEALTH,
        rating: 4.7,
        reviews: 450,
        price: 799,
        imageUrl: "https://picsum.photos/seed/alpha/600/400",
        description: "Boost energy, improve performance, and reclaim your vitality with this 30-day plan focusing on key lifestyle factors that impact testosterone.",
        benefits: [{icon: 'BarChart', text: 'Optimize Hormones'}, {icon: 'Zap', text: 'Increased Energy'}, {icon: 'Shield', text: 'Improved Vitality'}],
        whatYouGet: [
            { title: "Strength Program", description: "A complete strength training program to naturally boost testosterone." },
            { title: "Nutrition Guide", description: "A guide to foods and supplements that support hormone health." },
            { title: "Stress Reduction", description: "Techniques to lower cortisol and optimize testosterone levels." },
        ],
        painPoints: [{icon: 'Battery', text: 'Feeling low on energy?'}, {icon: 'TrendingDown', text: 'Noticing a dip in performance?'}, {icon: 'Info', text: 'Want a natural solution?'}],
        tasks: [TASKS[0], TASKS[1]],
        duration: "30 Days",
        focusAreas: ["Fitness", "Nutrition", "Stress Management"],
        level: "Intermediate",
        hasFreeTrial: false,
        coaches: [COACHES[1]],
    },
    {
        id: 5,
        title: "C-Suite Optimization",
        subtitle: "Peak performance for executives.",
        tagline: "Unlock your full potential with bio-hacking and coaching.",
        category: Category.PREMIUM,
        rating: 5.0,
        reviews: 120,
        price: 2499,
        imageUrl: "https://picsum.photos/seed/csuite/600/400",
        description: "Designed for high-performing individuals, this premium plan integrates bio-hacking, advanced nutrition, and executive coaching to unlock your full potential.",
        benefits: [{icon: 'Brain', text: 'Enhanced Focus'}, {icon: 'TrendingUp', text: 'Peak Productivity'}, {icon: 'Zap', text: 'Boundless Energy'}],
        whatYouGet: [
            { title: "1-on-1 Coaching", description: "Personalized coaching sessions with top executive performance coaches." },
            { title: "Biometric Tracking", description: "Integrate your health data for advanced insights and recommendations." },
            { title: "Cognitive Exercises", description: "Brain-training exercises to enhance focus, memory, and mental clarity." },
        ],
        painPoints: [{icon: 'Briefcase', text: 'Facing executive burnout?'}, {icon: 'Target', text: 'Need to maintain a competitive edge?'}, {icon: 'Coffee', text: 'Over-reliant on stimulants?'}],
        tasks: [TASKS[2], TASKS[3]],
        duration: "3 Months",
        focusAreas: ["Productivity", "Cognitive Function", "Bio-Hacking"],
        level: "Advanced",
        hasFreeTrial: false,
        coaches: [COACHES[0], COACHES[1], COACHES[2]],
    }
];

// Add more dummy plans for carousels
for (let i = 6; i <= 25; i++) {
    const basePlan = CARE_PLANS[(i - 6) % 5];
    CARE_PLANS.push({
        ...basePlan,
        id: i,
        title: `${basePlan.title} Vol. ${Math.floor(i/5)}`,
        imageUrl: `https://picsum.photos/seed/${basePlan.title.replace(/\s/g, '')}${i}/600/400`,
    });
}

export const TESTIMONIALS: Testimonial[] = [
    { id: 1, name: 'Priya S.', text: 'The Mindful Sleep Detox was a game-changer. I haven\'t slept this well in years!', imageUrl: 'https://picsum.photos/seed/priya/200/200', plan: 'Mindful Sleep Detox' },
    { id: 2, name: 'Amit K.', text: 'Lost 8kgs with the Weight Reset Diet and feel more energetic than ever. The recipes are delicious!', imageUrl: 'https://picsum.photos/seed/amit/200/200', plan: 'Weight Reset Diet' },
    { id: 3, name: 'Sunita M.', text: 'Finally feel in control of my PCOS. This plan gave me the tools I needed. Highly recommend!', imageUrl: 'https://picsum.photos/seed/sunita/200/200', plan: 'The PCOS Protocol' },
    { id: 4, name: 'Raj V.', text: 'The Alpha Testosterone Reset helped me get my drive back, both in the gym and at work.', imageUrl: 'https://picsum.photos/seed/raj/200/200', plan: 'Alpha Testosterone Reset' },
];

export const FEED_ITEMS: FeedItem[] = [
    {
        id: 1,
        title: "The Surprising Benefits of a 10-Minute Walk",
        category: "Physical Health",
        shortDescription: "Discover how a short daily walk can have a massive impact on your physical and mental well-being.",
        imageUrl: "https://picsum.photos/seed/walk/800/400",
        fullContent: "You might think that a 10-minute walk is too short to make a real difference, but science says otherwise. Regular, short walks can boost your cardiovascular health, improve your mood by releasing endorphins, and even enhance creativity. It's a low-impact activity that's accessible to almost everyone. The key is consistency. Try incorporating it into your daily routine, perhaps after lunch or as a way to start your morning. Over time, these small efforts compound into significant health benefits."
    },
    {
        id: 2,
        title: "5 Mindfulness Tricks to Reduce Stress Instantly",
        category: "Mental Wellness",
        shortDescription: "Feeling overwhelmed? These simple, science-backed mindfulness techniques can bring you back to the present moment.",
        imageUrl: "https://picsum.photos/seed/mindful/800/400",
        fullContent: "Stress is a part of modern life, but it doesn't have to control you. Mindfulness is the practice of paying attention to the present moment without judgment. Here are five quick tricks: 1. The 5-4-3-2-1 Method: Name five things you can see, four you can touch, three you can hear, two you can smell, and one you can taste. 2. Mindful Breathing: Focus solely on your breath for 60 seconds. 3. Body Scan: Mentally scan your body from head to toe, noticing any sensations. 4. Single-Tasking: Do one thing, like drinking tea, with your full attention. 5. Mindful Listening: Pay attention to the sounds around you without labeling them. These techniques can be done anywhere, anytime."
    },
    {
        id: 3,
        title: "Are You Hydrated? The Importance of Water",
        category: "Lifestyle & Nutrition",
        shortDescription: "Water is essential for life, yet many of us don't drink enough. Learn the signs of dehydration and how to stay properly hydrated.",
        imageUrl: "https://picsum.photos/seed/water/800/400",
        fullContent: "Your body is about 60% water, and it's crucial for everything from regulating body temperature to lubricating joints and helping your brain function. Signs of mild dehydration include thirst, headache, fatigue, and brain fog. The common advice of 'eight glasses a day' is a good starting point, but your needs can vary based on activity level and climate. Try carrying a reusable water bottle, eating water-rich foods like cucumber and watermelon, and setting reminders on your phone to keep your fluid intake up throughout the day."
    },
    {
        id: 4,
        title: "Unlocking Better Sleep: Your Guide to Sleep Hygiene",
        category: "Mental Wellness",
        shortDescription: "Good sleep is the cornerstone of good health. Implement these sleep hygiene tips to transform your nights.",
        imageUrl: "https://picsum.photos/seed/sleephygiene/800/400",
        fullContent: "Sleep hygiene refers to the habits and practices that are conducive to sleeping well on a regular basis. Key tips include: maintaining a consistent sleep schedule (even on weekends), creating a restful environment that is dark, quiet, and cool, avoiding large meals, caffeine, and alcohol before bedtime, and getting some exercise during the day. It's also important to put away electronic devices at least 30 minutes before bed, as the blue light can interfere with your body's production of melatonin, the sleep hormone."
    },
     {
        id: 5,
        title: "The Power of Protein for Satiety and Muscle Growth",
        category: "Lifestyle & Nutrition",
        shortDescription: "Learn why protein is a macronutrient powerhouse and how to incorporate more of it into your diet effectively.",
        imageUrl: "https://picsum.photos/seed/protein/800/400",
        fullContent: "Protein is vital for building and repairing tissues, including muscle. It also plays a key role in satiety, helping you feel fuller for longer, which can aid in weight management. Good sources include lean meats, poultry, fish, eggs, dairy products, legumes, nuts, and seeds. Aim to include a source of protein with every meal to stabilize blood sugar levels and support your body's needs. Whether your goal is to build muscle, lose weight, or simply maintain good health, adequate protein intake is non-negotiable."
    },
];


export const CATEGORIES_ORDER: Category[] = [
    Category.PREMIUM,
    Category.LIFESTYLE,
    Category.MENTAL_WELLNESS,
    Category.MENS_HEALTH,
    Category.WOMENS_HEALTH,
];