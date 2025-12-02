import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { Course, CourseListResponse, CourseDetailResponse } from '../../core/models/course.model';
import { API_URL } from '../../core/constants';

@Injectable({
    providedIn: 'root'
})
export class CourseService {

    constructor(private http: HttpClient, private router: Router) { }

    getCourses(): Observable<Course[]> {
        const token = localStorage.getItem('auth_token');
        if (!token) {
            this.router.navigate(['/login']);
            return of([]);
        }
        return this.http.get<CourseListResponse>(`${API_URL}/course/`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).pipe(
            map(response => response.data.results)
        );
    }

    getCourseById(id: string): Observable<Course> {
        const token = localStorage.getItem('auth_token');
        if (!token) {
            this.router.navigate(['/login']);
            // @ts-ignore
            return of(null);
        }
        return this.http.get<CourseDetailResponse>(`${API_URL}/course/${id}/`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).pipe(
            map(response => response.data)
        );
    }
}
