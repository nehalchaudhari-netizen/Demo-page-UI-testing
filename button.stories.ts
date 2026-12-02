import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { fn } from 'storybook/test';
import { ButtonComponent } from './button.component';

const meta: Meta<ButtonComponent> = {
  title: 'Components/mat-flat-button',
  component: ButtonComponent,
  tags: ['autodocs'],
  args: { label: 'Label', icon: 'star', disabled: false, clicked: fn() },
  argTypes: {
    icon: { control: 'text', description: 'Material Symbols icon name; empty for none' },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
  },
  parameters: {
    docs: { description: { component: 'Filled button for the main action on a screen. Hover, focus and pressed states are live: point at, tab to or click the button.' } },
  },
};
export default meta;
type Story = StoryObj<ButtonComponent>;

export const Default: Story = {};
export const WithoutIcon: Story = { args: { icon: '' } };
export const Disabled: Story = { args: { disabled: true } };

/** Enabled and disabled, with and without an icon, as laid out in the Figma kit. */
export const AllStates: Story = {
  decorators: [moduleMetadata({ imports: [ButtonComponent] })],
  render: () => ({
    template: `
      <div style="display:flex; gap:24px; align-items:center; flex-wrap:wrap">
        <ds-button label="Label" icon="star" />
        <ds-button label="Label" />
        <ds-button label="Label" icon="star" [disabled]="true" />
        <ds-button label="Label" [disabled]="true" />
      </div>`,
  }),
};
