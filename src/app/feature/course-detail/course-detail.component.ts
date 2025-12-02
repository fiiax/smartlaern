import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Course } from '../../core/models/course.model';
import { CourseService } from '../../shared/services/course.service';
import { DurationPipe } from '../../shared/pipes/duration.pipe';

@Component({
    selector: 'app-course-detail',
    standalone: true,
    imports: [CommonModule, DurationPipe],
    templateUrl: './course-detail.component.html',
    styleUrls: ['./course-detail.component.css']
})
export class CourseDetailComponent implements OnInit {
    course: Course | null = null;
    isLoading: boolean = true;
    errorMessage: string = '';

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private courseService: CourseService
    ) { }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.fetchCourseDetails(id);
        } else {
            this.errorMessage = 'Invalid Course ID';
            this.isLoading = false;
        }
    }

    fetchCourseDetails(id: string): void {
        this.courseService.getCourseById(id).subscribe({
            next: (data) => {
                this.course = data;
                this.isLoading = false;
            },
            error: (err) => {
                this.errorMessage = 'Failed to load course details.';
                this.isLoading = false;
                console.error('Error fetching course details:', err);
            }
        });
    }

    goBack(): void {
        this.router.navigate(['/courses']);
    }
}
