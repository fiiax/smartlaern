export interface Course {
    uid: string;
    course_name: string;
    course_description: string;
    course_author: string;
    course_duration?: number;
    course_thumbnail?: string;
    created_date?: string;
    lecture_count?: number;
    average_rating?: number;
    // Add other fields as needed based on the response
}

export interface CourseListResponse {
    status: string;
    code: number;
    data: {
        count: number;
        next: string | null;
        previous: string | null;
        results: Course[];
    };
    message: string;
}

export interface CourseDetailResponse {
    status: string;
    code: number;
    data: Course;
    message: string;
}
