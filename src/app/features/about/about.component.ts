import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  protected readonly values = [
    {
      title: 'Design Excellence',
      description: 'We craft clean, intuitive experiences grounded in user research and accessibility.'
    },
    {
      title: 'Operational Clarity',
      description: 'Transparent workflows and documentation make onboarding effortless for new teams.'
    },
    {
      title: 'Continuous Delivery',
      description: 'Automated tooling keeps releases fast, reliable, and observable.'
    }
  ];

  protected readonly milestones = [
    { year: '2022', title: 'Ideation', summary: 'Conceptualized the platform and validated with early adopters.' },
    { year: '2023', title: 'Foundation', summary: 'Designed the core architecture and delivered core modules.' },
    {
      year: '2024',
      title: 'Scale',
      summary: 'Introduced advanced analytics, role-based access, and multi-tenant support.'
    }
  ];
}

