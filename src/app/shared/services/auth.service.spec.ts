import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { API_URL } from '../../core/constants';
import { provideZonelessChangeDetection } from '@angular/core';
import { LoginResponse } from '../../core/models/auth.model';

describe('AuthService', () => {
    let service: AuthService;
    let httpMock: HttpTestingController;
    let routerSpy: jasmine.SpyObj<Router>;

    beforeEach(() => {
        routerSpy = jasmine.createSpyObj('Router', ['navigate']);

        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule],
            providers: [
                provideZonelessChangeDetection(),
                AuthService,
                { provide: Router, useValue: routerSpy }
            ]
        });

        service = TestBed.inject(AuthService);
        httpMock = TestBed.inject(HttpTestingController);

        localStorage.clear();
    });

    afterEach(() => {
        if (httpMock) {
            httpMock.verify();
        }
        localStorage.clear();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should login successfully and store token', () => {
        const mockResponse: LoginResponse = {
            status: 'success',
            code: 200,
            data: {
                access: 'fake-jwt-token',
                refresh: 'fake-refresh-token',
                role: 'admin',
                permissions: [],
                uid: '123'
            },
            message: ''
        };
        const credentials = { username: 'test@example.com', password: 'password' };

        service.login(credentials).subscribe(response => {
            expect(response.data.access).toEqual('fake-jwt-token');
            expect(localStorage.getItem('auth_token')).toEqual('fake-jwt-token');
        });

        const req = httpMock.expectOne(`${API_URL}/users/login/`);
        expect(req.request.method).toBe('POST');
        req.flush(mockResponse);
    });
});
