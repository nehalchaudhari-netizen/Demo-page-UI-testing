import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';
import { ButtonComponent, CheckboxComponent, FormFieldComponent, RadioButtonGroupComponent } from '../../design-system';

export interface Candidate {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  location: string;
  employmentType: string;
  consent: boolean;
}

type Field = Exclude<keyof Candidate, 'consent' | 'employmentType'>;

const EMPTY: Candidate = {
  firstName: '', lastName: '', email: '', phone: '', position: '', experience: '', location: '',
  employmentType: 'full-time', consent: false,
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+]?[\d\s()-]{7,20}$/;

/** "Add candidate" screen built from the Storybook components. */
@Component({
  selector: 'app-add-candidate',
  imports: [FormFieldComponent, RadioButtonGroupComponent, CheckboxComponent, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './add-candidate.component.html',
  styleUrl: './add-candidate.component.scss',
})
export class AddCandidateComponent {
  /** Emits the candidate when the form is submitted and valid. */
  readonly submitted = output<Candidate>();

  readonly employmentTypes = [
    { value: 'full-time', label: 'Full-time' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'internship', label: 'Internship' },
  ];

  readonly model = signal<Candidate>({ ...EMPTY });
  readonly attempted = signal(false);
  readonly savedName = signal('');

  readonly errors = computed(() => {
    const m = this.model();
    const e: Partial<Record<Field | 'consent', string>> = {};
    if (!m.firstName.trim()) e.firstName = 'Enter a first name';
    if (!m.lastName.trim()) e.lastName = 'Enter a last name';
    if (!m.email.trim()) e.email = 'Enter an email address';
    else if (!EMAIL.test(m.email.trim())) e.email = 'Enter a valid email, like name@company.com';
    if (!m.phone.trim()) e.phone = 'Enter a phone number';
    else if (!PHONE.test(m.phone.trim())) e.phone = 'Enter a valid phone number';
    if (!m.position.trim()) e.position = 'Enter the position applied for';
    if (m.experience.trim() && !(Number(m.experience) >= 0 && Number(m.experience) <= 60)) e.experience = 'Enter years between 0 and 60';
    if (!m.consent) e.consent = 'Consent is required to add a candidate';
    return e;
  });

  /** Error shown for a field — only after the first submit attempt. */
  error(field: Field | 'consent'): string {
    return this.attempted() ? (this.errors()[field] ?? '') : '';
  }

  update<K extends keyof Candidate>(key: K, value: Candidate[K]): void {
    this.model.update((m) => ({ ...m, [key]: value }));
    this.savedName.set('');
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.attempted.set(true);
    if (Object.keys(this.errors()).length) return;
    const candidate = { ...this.model() };
    this.submitted.emit(candidate);
    this.savedName.set(`${candidate.firstName} ${candidate.lastName}`.trim());
    this.model.set({ ...EMPTY });
    this.attempted.set(false);
  }
}
