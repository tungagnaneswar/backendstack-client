export const mockDashboardData = {
    user: {
        id: "u-12345",
        name: "Gnaneswar",
        avatar: "G",
        joinDate: "2026-01-15"
    },
    learningStreak: {
        current: 7,
        longest: 14,
        isActiveToday: true,
        thisWeek: [true, true, true, true, false, false, false] // Mon-Sun
    },
    weeklyGoal: {
        targetHours: 5,
        completedHours: 3.5,
        progress: 70
    },
    enrolledCourses: [
        {
            id: "java-collections",
            title: "Java Collections Framework",
            slug: "java-collections",
            icon: "Layers",
            iconBg: "bg-orange-100",
            iconColor: "text-orange-600",
            progress: 60,
            completedLessons: 12,
            totalLessons: 20,
            lastAccessed: "2 hours ago",
            isNew: false
        },
        {
            id: "dsa-basics",
            title: "Time Complexity & Arrays",
            slug: "dsa-basics",
            icon: "Layers",
            iconBg: "bg-pink-100",
            iconColor: "text-pink-600",
            progress: 15,
            completedLessons: 3,
            totalLessons: 20,
            lastAccessed: "2 days ago",
            isNew: false
        }
    ],
    achievements: [
        { id: "a1", title: "7 Day Streak", icon: "Flame", earnedAt: "2026-06-08" },
        { id: "a2", title: "Java Explorer", icon: "Coffee", earnedAt: "2026-05-25" },
        { id: "a3", title: "First Course", icon: "Award", earnedAt: "2026-05-20" }
    ],
    recommendedCourses: [
        {
            id: "java-exception-handling",
            title: "Exception Handling",
            slug: "java-exception-handling",
            icon: "Code2",
            level: "Intermediate",
            reason: "Recommended based on your activity"
        },
        {
            id: "spring-boot-intro",
            title: "Spring Boot Essentials",
            slug: "spring-boot-intro",
            icon: "Zap",
            level: "Advanced",
            reason: "Popular among Java developers"
        }
    ]
};
