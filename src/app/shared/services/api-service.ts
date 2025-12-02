import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private httpClient: HttpClient) {}

  post(endpoint: string, data: any): any {
    return this.httpClient.post(endpoint, data);
  }

  get(endpoint: string): any {
    return endpoint;
  }
}
