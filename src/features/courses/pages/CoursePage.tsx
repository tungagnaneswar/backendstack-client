'use client';

import { useState, useEffect } from 'react';
import { courseService } from '../services/courseService';

interface CoursePageProps {
    slug: string;
}

export function CoursePage({ slug }: CoursePageProps) {
    const [course, setCourse] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const response = await courseService.getCourseBySlug(slug);
                const data = (response as any)?.data || response;
                setCourse(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load course');
            } finally {
                setLoading(false);
            }
        })();
    }, [slug]);

    if (loading) return <div className="p-8">Loading...</div>;
    if (error) return <div className="p-8 text-red-600">Error: {error}</div>;
    if (!course) return <div className="p-8">Course not found</div>;

    return (
        <div className="container py-12">
            <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
            <p className="text-lg text-gray-600">{course.description}</p>
            {/* Course content goes here */}
        </div>
    );
}
