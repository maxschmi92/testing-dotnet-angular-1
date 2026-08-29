import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { ApiV1Service, User } from '@angular-dotnet/data-access';
import { UserList } from '@angular-dotnet/ui';

@Component({
  selector: 'app-root',
  imports: [UserList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly api = inject(ApiV1Service);

  protected readonly users = signal<User[]>([]);
  protected readonly loading = signal(true);

  constructor() {
    this.reload();
  }

  protected reload(): void {
    this.loading.set(true);
    this.api.getUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  protected addUser(user: { name: string; email: string }): void {
    this.api.createUser(user).subscribe(() => this.reload());
  }
}
