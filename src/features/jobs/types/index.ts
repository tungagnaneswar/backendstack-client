export type JobCategory = 'All' | 'Full-time' | 'Internship' | 'Fresher Drive' | 'Remote';
export type ExperienceLevel = 'All' | 'Freshers (0-1 yrs)' | '1-3 yrs' | '3+ yrs';

export interface CuratedJob {
    id: string;
    title: string;
    company: string;
    companyLogo?: string;
    companyColor?: string;
    location: string;
    type: 'Full-time' | 'Internship' | 'Off-Campus Drive';
    experience: string;
    salary?: string;
    batch?: string;
    source: 'LinkedIn' | 'Twitter/X' | 'Official Career Portal' | 'Wellfound';
    sourceUrl: string;
    postedAt?: string;
    deadline?: string;
    tags: string[];
    description: string;
    requirements: string[];
    verified: boolean;
    featured?: boolean;
}

export interface JobFilterState {
    search: string;
    category: JobCategory;
    experience: ExperienceLevel;
    location: string;
}
