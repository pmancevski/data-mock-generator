import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { HealthResponse } from '../models/health-response.model';
import { timeout } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class HealthCheckService {
    private readonly apiUrl = environment.apiUrl;
    private readonly healthUrl = `${this.apiUrl}/api/${environment.apiVersion}/health`;

    constructor(private http: HttpClient) {
    }

    checkHealth() {
        return this.http.get<HealthResponse>(this.healthUrl).pipe(
        timeout(5000)
        );
    }
}