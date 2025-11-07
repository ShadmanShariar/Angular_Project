import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

type UserStatus = 'Active' | 'Invited' | 'Suspended';

interface User {
  name: string;
  role: string;
  location: string;
  lastActive: string;
  spend: number;
  status: UserStatus;
}

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {
  private readonly users = signal<User[]>([
    { name: 'Ava Martinez', role: 'Product Manager', location: 'Berlin, DE', lastActive: '2024-11-02', spend: 18240, status: 'Active' },
    { name: 'Noah Johnson', role: 'Solutions Architect', location: 'Austin, US', lastActive: '2024-11-06', spend: 15400, status: 'Active' },
    { name: 'Liam Singh', role: 'Finance Analyst', location: 'Toronto, CA', lastActive: '2024-10-30', spend: 9450, status: 'Invited' },
    { name: 'Sofia Anders', role: 'Operations Lead', location: 'Stockholm, SE', lastActive: '2024-11-01', spend: 12890, status: 'Active' },
    { name: 'Michael Chen', role: 'Engineering Manager', location: 'Singapore, SG', lastActive: '2024-11-05', spend: 21050, status: 'Active' },
    { name: 'Isabella Rossi', role: 'Customer Success', location: 'Milan, IT', lastActive: '2024-10-28', spend: 7850, status: 'Suspended' }
  ]);

  protected readonly filterTerm = signal('');
  protected readonly activeStatus = signal<'All' | UserStatus>('All');

  protected readonly filteredUsers = computed(() => {
    const term = this.filterTerm().toLowerCase();
    const status = this.activeStatus();
    return this.users().filter(user => {
      const matchesTerm =
        !term ||
        user.name.toLowerCase().includes(term) ||
        user.role.toLowerCase().includes(term) ||
        user.location.toLowerCase().includes(term);
      const matchesStatus = status === 'All' || user.status === status;
      return matchesTerm && matchesStatus;
    });
  });

  protected updateFilter(term: string) {
    this.filterTerm.set(term.trim());
  }

  protected setStatusFilter(status: 'All' | UserStatus) {
    this.activeStatus.set(status);
  }

  protected displayStatus(status: UserStatus) {
    return status;
  }
}

