import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Course } from '../../../core/models/course.model';
import { CourseService } from '../../../shared/services/course.service';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-list.html',
  styleUrls: ['./course-list.css'],
})
export class CourseList implements OnInit {
  courses: Course[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(private courseService: CourseService, private router: Router) { }

  ngOnInit(): void {
    this.fetchCourses();
  }

  fetchCourses(): void {
    this.courseService.getCourses().subscribe({
      next: (data) => {
        this.courses = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load courses. Please try again later.';
        this.isLoading = false;
        console.error('Error fetching courses:', err);
      }
    });
  }

  viewCourse(id: string): void {
    this.router.navigate(['/courses', id]);
  }
}
