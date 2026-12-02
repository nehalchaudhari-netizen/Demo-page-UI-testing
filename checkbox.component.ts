import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';

/** Checkbox (`mat-checkbox`) from the Figma kit: selected, unselected or indeterminate. */
@Component({
  selector: 'ds-checkbox',
  imports: [MatCheckboxModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-checkbox
      [checked]="checked()"
      [indeterminate]="indeterminate()"
      [disabled]="disabled()"
      [labelPosition]="labelPosition()"
      [attr.aria-label]="label() ? null : ariaLabel()"
      (change)="checked.set($event.checked)"
      (indeterminateChange)="indeterminate.set($event)">
      {{ label() }}
    </mat-checkbox>
  `,
})
export class CheckboxComponent {
  /** Visible label; leave empty for a box on its own (then `ariaLabel` describes it). */
  label = input('Label');
  /** Two-way bindable with `[(checked)]`. */
  checked = model(false);
  /** Shows a dash: some, but not all, of a group are selected. Clears when the user clicks. */
  indeterminate = model(false);
  disabled = input(false);
  labelPosition = input<'after' | 'before'>('after');
  ariaLabel = input('Checkbox');
}
