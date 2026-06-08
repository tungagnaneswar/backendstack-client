export const mockInterviewData = {
    stats: {
        totalMockInterviews: 12,
        averageScore: 85,
        questionsSolved: 145,
        streakDays: 4
    },
    categories: [
        {
            id: "java-core",
            title: "Core Java",
            icon: "Coffee",
            color: "text-orange-500",
            bg: "bg-orange-100",
            progress: 80,
            questionCount: 150
        },
        {
            id: "dsa",
            title: "Data Structures",
            icon: "Layers",
            color: "text-pink-500",
            bg: "bg-pink-100",
            progress: 45,
            questionCount: 300
        },
        {
            id: "system-design",
            title: "System Design",
            icon: "Network",
            color: "text-blue-500",
            bg: "bg-blue-100",
            progress: 20,
            questionCount: 50
        }
    ],
    recentInterviews: [
        {
            id: "mi-1",
            role: "Software Engineer I",
            date: "2026-06-05",
            score: 88,
            feedback: "Strong grasp of OOP concepts. Needs improvement in dynamic programming."
        },
        {
            id: "mi-2",
            role: "Backend Developer",
            date: "2026-05-28",
            score: 75,
            feedback: "Good API design skills. Review database indexing strategies."
        }
    ],
    upcomingSessions: [
        {
            id: "us-1",
            title: "Mock Interview with Jnani AI",
            topic: "Advanced DSA",
            scheduledFor: "Today, 5:00 PM"
        }
    ]
};
