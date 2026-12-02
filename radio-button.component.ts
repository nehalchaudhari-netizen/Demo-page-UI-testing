import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

/** Radio button group (`mat-radio-group` + `mat-radio-button`) from the Figma kit. */
@Component({
  selector: 'ds-radio-group',
  imports: [FormsModule, MatRadioModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    mat-radio-group { display: flex; gap: 8px; }
    mat-radio-group.vertical { flex-direction: column; align-items: flex-start; }
  `,
  template: `
    <mat-radio-group
      [(ngModel)]="value"
      [disabled]="disabled()"
      [attr.aria-label]="ariaLabel()"
      [class.vertical]="direction() === 'vertical'">
      @for (option of options(); track option.value) {
        <mat-radio-button [value]="option.value" [disabled]="option.disabled ?? false">{{ option.label }}</mat-radio-button>
      }
    </mat-radio-group>
  `,
})
export class RadioButtonGroupComponent {
  options = input<RadioOption[]>([]);
  /** Selected option's value; two-way bindable with `[(value)]`. */
  value = model<string | null>(null);
  disabled = input(false);
  direction = input<'horizontal' | 'vertical'>('horizontal');
  /** Describes the group for screen readers when there is no visible heading. */
  ariaLabel = input('Options');
}
