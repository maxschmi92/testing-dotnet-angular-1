import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  signal,
} from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';

/**
 * Minimal shape this presentational component needs. Kept local so `shared/ui`
 * stays generic and does not depend on `shared/data-access`.
 */
export interface UserListItem {
  id?: number | string;
  name: string;
  email: string;
}
export interface User {
  name: string;
  email: string;
}
/**
 * Presentational user list. Renders users and emits `add` when the form is
 * submitted with a valid name + email — it holds no data-access logic of its own.
 */
@Component({
  selector: 'lib-user-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
  imports: [FormField],
})
export class UserList {
  readonly heading = input('Users');
  readonly users = input.required<UserListItem[]>();
  readonly loading = input(false);

  readonly add = output<User>();

  private userModel = signal<User>({ name: '', email: '' });
  protected userForm = form(this.userModel, (schema) => {
    required(schema.name, { message: 'Name is required' });
    required(schema.email, { message: 'Email is required' });
    email(schema.email, { message: 'Please enter a valid email address' });
  });

  protected submit(): void {
    if (this.userForm().valid()) {
      this.add.emit(this.userModel());
      this.userForm().reset();
    }
  }
}
