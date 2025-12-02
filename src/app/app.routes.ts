import { Routes } from '@angular/router';
import { LoginComponent } from './feature/login/components/login-component/login-component';
import { CourseList } from './feature/course-list/course-list/course-list';
import { CourseDetailComponent } from './feature/course-detail/course-detail.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'courses', component: CourseList, canActivate: [authGuard] },
  { path: 'courses/:id', component: CourseDetailComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];