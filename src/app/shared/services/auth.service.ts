import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { API_URL } from '../../core/constants';
import { LoginPayload, LoginResponse } from '../../core/models/auth.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private tokenKey = 'auth_token';
    private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());

    constructor(private http: HttpClient, private router: Router) { }

    login(credentials: LoginPayload): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${API_URL}/users/login/`, credentials).pipe(
            tap(response => {
                if (response.data && response.data.access) {
                    this.setToken(response.data.access);
                    this.isLoggedInSubject.next(true);
                }
            })
        );
    }

    logout(): void {
        localStorage.removeItem(this.tokenKey);
        this.isLoggedInSubject.next(false);
        this.router.navigate(['/']);
    }

    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    private setToken(token: string): void {
        localStorage.setItem(this.tokenKey, token);
    }

    private hasToken(): boolean {
        return !!localStorage.getItem(this.tokenKey);
    }

    get isLoggedIn$(): Observable<boolean> {
        return this.isLoggedInSubject.asObservable();
    }

    get isAuthenticated(): boolean {
        return this.hasToken();
    }
}
