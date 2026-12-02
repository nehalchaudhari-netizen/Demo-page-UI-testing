import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

/** Filled button (`mat-flat-button`) from the Figma kit: 40px tall, fully rounded, primary fill. */
@Component({
  selector: 'ds-button',
  imports: [MatButtonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button mat-flat-button [type]="type()" [disabled]="disabled()" (click)="clicked.emit($event)">
      @if (icon()) {
        <mat-icon fontSet="material-symbols-outlined">{{ icon() }}</mat-icon>
      }
      {{ label() }}
    </button>
  `,
})
export class ButtonComponent {
  /** Button text. */
  label = input('Label');
  /** Optional leading Material Symbols icon name, e.g. `star`. Leave empty for no icon. */
  icon = input<string>('');
  disabled = input(false);
  type = input<'button' | 'submit' | 'reset'>('button');
  clicked = output<MouseEvent>();
}
