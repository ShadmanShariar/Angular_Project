import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  protected readonly highlights = [
    {
      title: 'Powerful Toolkit',
      description:
        'Modern Angular architecture with best practices baked in. Compose features quickly with standalone components.',
      icon: 'bolt'
    },
    {
      title: 'Enterprise Ready',
      description:
        'Scalable structure, accessibility-first UI patterns, and performance tuning for large organizations.',
      icon: 'shield-check'
    },
    {
      title: 'Actionable Insights',
      description:
        'Dashboards and list views provide a clear view of your data. Customize and extend with ease.',
      icon: 'chart-mixed'
    }
  ];

  protected readonly quickLinks = [
    { title: 'Get Started', description: 'Set up your first module and deploy with confidence.' },
    { title: 'Design System', description: 'Leverage reusable tokens for a cohesive experience.' },
    { title: 'Component Library', description: 'Pre-built widgets that accelerate delivery.' }
  ];
}

