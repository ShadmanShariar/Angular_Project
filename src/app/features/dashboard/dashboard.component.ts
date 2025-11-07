import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Metric {
  label: string;
  value: string;
  delta: number;
  trend: 'up' | 'down';
}

interface Activity {
  title: string;
  description: string;
  time: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  private readonly metricData = signal<Metric[]>([
    { label: 'Active Users', value: '18,245', delta: 12.5, trend: 'up' },
    { label: 'Conversion Rate', value: '4.3%', delta: 1.2, trend: 'up' },
    { label: 'Avg. Session', value: '6m 12s', delta: -0.8, trend: 'down' },
    { label: 'Support Tickets', value: '128', delta: -6.4, trend: 'up' }
  ]);

  protected readonly metrics = computed(() => this.metricData());

  protected readonly activityFeed: Activity[] = [
    { title: 'Team Sync', description: 'Product team shared the Q4 OKRs with leadership.', time: '2h ago' },
    { title: 'New Integration', description: 'Slack integration connected for workspace “Northwind”.', time: '5h ago' },
    { title: 'User Milestone', description: 'Reached 5K weekly active admins in EMEA region.', time: 'Yesterday' },
    { title: 'Release', description: 'Version 3.2 deployed with enhanced auditing.', time: '2 days ago' }
  ];

  protected readonly statusCards = [
    { title: 'Launch Readiness', status: 'On Track', description: '95% of go-live tasks are complete.' },
    { title: 'Security Audits', status: 'Scheduled', description: 'Next review on Nov 22 with SOC2 partner.' },
    { title: 'Incident Response', status: 'Nominal', description: 'No escalations for the past 30 days.' }
  ];
}

