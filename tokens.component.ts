import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';

interface ColorGroup { title: string; tokens: string[]; }

const COLOR_GROUPS: ColorGroup[] = [
  { title: 'Primary', tokens: ['primary', 'on-primary', 'primary-container', 'on-primary-container', 'primary-fixed', 'on-primary-fixed', 'primary-fixed-dim', 'inverse-primary'] },
  { title: 'Secondary', tokens: ['secondary', 'on-secondary', 'secondary-container', 'on-secondary-container', 'secondary-fixed', 'on-secondary-fixed', 'on-secondary-fixed-variant', 'secondary-fixed-dim'] },
  { title: 'Tertiary', tokens: ['tertiary', 'on-tertiary', 'tertiary-container', 'on-tertiary-container', 'tertiary-fixed', 'on-tertiary-fixed', 'on-tertiary-fixed-variant', 'tertiary-fixed-dim'] },
  { title: 'Error', tokens: ['error', 'on-error', 'error-container', 'on-error-container'] },
  { title: 'Surface', tokens: ['background', 'on-background', 'surface', 'on-surface', 'surface-variant', 'on-surface-variant', 'surface-bright', 'surface-dim', 'surface-tint', 'inverse-surface', 'inverse-on-surface'] },
  { title: 'Surface containers', tokens: ['surface-container-lowest', 'surface-container-low', 'surface-container', 'surface-container-high', 'surface-container-highest'] },
  { title: 'Outline & scrim', tokens: ['outline', 'outline-variant', 'scrim'] },
];

const TYPE_STYLES = [
  'display-large', 'display-medium', 'display-small',
  'headline-large', 'headline-medium', 'headline-small',
  'title-large', 'title-medium', 'title-small',
  'body-large', 'body-medium', 'body-small',
  'label-large', 'label-medium', 'label-small',
];

/** Shows the design tokens as they are applied right now (read from the page's CSS variables). */
@Component({
  selector: 'ds-tokens',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host { display: block; color: var(--mat-sys-on-surface); }
    h2 { font: var(--mat-sys-headline-small); margin: 32px 0 4px; }
    h3 { font: var(--mat-sys-title-medium); margin: 24px 0 12px; color: var(--mat-sys-on-surface-variant); }
    p.intro { font: var(--mat-sys-body-medium); color: var(--mat-sys-on-surface-variant); margin: 0; }
    code { font-family: ui-monospace, Menlo, monospace; font-size: 12px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
    .swatch { border: 1px solid var(--mat-sys-outline-variant); border-radius: 12px; overflow: hidden; background: var(--mat-sys-surface-container-lowest); }
    .chip { height: 64px; border-bottom: 1px solid var(--mat-sys-outline-variant); }
    .meta { padding: 8px 10px; display: flex; flex-direction: column; gap: 2px; }
    .meta strong { font: var(--mat-sys-label-large); font-weight: 500; }
    .meta span { font: var(--mat-sys-body-small); color: var(--mat-sys-on-surface-variant); }
    table { border-collapse: collapse; width: 100%; }
    td, th { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--mat-sys-outline-variant); vertical-align: middle; }
    th { font: var(--mat-sys-label-medium); color: var(--mat-sys-on-surface-variant); }
    td.spec { font: var(--mat-sys-body-small); color: var(--mat-sys-on-surface-variant); white-space: nowrap; }
  `,
  template: `
    <h2 style="margin-top:0">Colour</h2>
    <p class="intro">Figma variable <code>mat/sys/&lt;name&gt;</code> is CSS variable <code>--mat-sys-&lt;name&gt;</code>.</p>
    @for (group of colorGroups; track group.title) {
      <h3>{{ group.title }}</h3>
      <div class="grid">
        @for (t of group.tokens; track t) {
          <div class="swatch">
            <div class="chip" [style.background]="'var(--mat-sys-' + t + ')'"></div>
            <div class="meta">
              <strong>{{ t }}</strong>
              <span><code>--mat-sys-{{ t }}</code></span>
              <span>{{ value(t) }}</span>
            </div>
          </div>
        }
      </div>
    }

    <h2>Typography</h2>
    <p class="intro">Roboto, tracking 0. Use as <code>font: var(--mat-sys-&lt;style&gt;)</code>.</p>
    <table>
      <thead><tr><th>Style</th><th>Size / line height / weight</th><th>Sample</th></tr></thead>
      <tbody>
        @for (s of typeStyles; track s) {
          <tr>
            <td><code>{{ s }}</code></td>
            <td class="spec">{{ value(s + '-size') }} / {{ value(s + '-line-height') }} / {{ value(s + '-weight') }}</td>
            <td [style.font]="'var(--mat-sys-' + s + ')'">Hello User</td>
          </tr>
        }
      </tbody>
    </table>
  `,
})
export class TokensComponent implements AfterViewInit {
  readonly colorGroups = COLOR_GROUPS;
  readonly typeStyles = TYPE_STYLES;
  private readonly cdr = inject(ChangeDetectorRef);
  private styles: CSSStyleDeclaration | null = null;

  ngAfterViewInit(): void {
    this.styles = getComputedStyle(document.documentElement);
    this.cdr.detectChanges();
  }

  value(token: string): string {
    return this.styles?.getPropertyValue(`--mat-sys-${token}`).trim() || '';
  }
}
