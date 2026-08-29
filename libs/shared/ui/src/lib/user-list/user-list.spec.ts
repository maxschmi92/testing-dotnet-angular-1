import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserList } from './user-list';

describe('UserList', () => {
  let fixture: ComponentFixture<UserList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserList],
    }).compileComponents();
    fixture = TestBed.createComponent(UserList);
    fixture.componentRef.setInput('users', []);
    fixture.detectChanges();
  });

  /** Simulate a user keystroke so the Signal Forms `[formField]` binding updates. */
  function setField(input: HTMLInputElement, value: string): void {
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  function inputs(): HTMLInputElement[] {
    return Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('input'),
    );
  }

  function submitForm(): void {
    const form = (fixture.nativeElement as HTMLElement).querySelector('form');
    (form as HTMLFormElement).dispatchEvent(new Event('submit'));
  }

  it('renders the empty state', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('No users yet');
  });

  it('emits add with the entered name and email', async () => {
    let emitted: { name: string; email: string } | undefined;
    fixture.componentInstance.add.subscribe((u) => (emitted = u));

    const [nameInput, emailInput] = inputs();
    setField(nameInput, 'Ada Lovelace');
    setField(emailInput, 'ada@example.com');
    await fixture.whenStable();

    submitForm();

    expect(emitted).toEqual({ name: 'Ada Lovelace', email: 'ada@example.com' });
  });

  it('does not emit add when both fields are empty', async () => {
    let emitted = false;
    fixture.componentInstance.add.subscribe(() => (emitted = true));

    submitForm();
    await fixture.whenStable();

    expect(emitted).toBe(false);
  });

  it('does not emit add when the name is blank', async () => {
    let emitted = false;
    fixture.componentInstance.add.subscribe(() => (emitted = true));

    const [, emailInput] = inputs();
    setField(emailInput, 'ada@example.com');
    await fixture.whenStable();

    submitForm();

    expect(emitted).toBe(false);
  });

  it('does not emit add when the email is invalid', async () => {
    let emitted = false;
    fixture.componentInstance.add.subscribe(() => (emitted = true));

    const [nameInput, emailInput] = inputs();
    setField(nameInput, 'Ada Lovelace');
    setField(emailInput, 'not-an-email');
    await fixture.whenStable();

    submitForm();

    expect(emitted).toBe(false);
  });

  it('keeps the Add button disabled until the form is valid', async () => {
    const button = (fixture.nativeElement as HTMLElement).querySelector(
      'button',
    ) as HTMLButtonElement;
    expect(button.disabled).toBe(true);

    const [nameInput, emailInput] = inputs();
    setField(nameInput, 'Ada Lovelace');
    setField(emailInput, 'ada@example.com');
    await fixture.whenStable();

    expect(button.disabled).toBe(false);
  });
});
