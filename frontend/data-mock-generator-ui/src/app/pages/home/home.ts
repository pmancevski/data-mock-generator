import { Component, OnInit, signal } from '@angular/core';
import { HealthCheckService } from '../../services/health-check.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  protected readonly backendStatus = signal<'checking' | 'up' | 'down'>('checking');

  constructor(private healthCheckService: HealthCheckService) {}

  ngOnInit(): void {
    this.healthCheckService.checkHealth().subscribe({
      next: (response) => {
        this.backendStatus.set(response.status === 'UP' ? 'up' : 'down');
      },
      error: (error) => {
        this.backendStatus.set('down');
        console.error('Backend is unavailable:', error);
      },
    });
  }
}