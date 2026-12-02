import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { RadioButtonGroupComponent } from './radio-button.component';

const options = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'biweekly', label: 'Bi-weekly' },
  { value: 'weekly', label: 'Weekly' },
];

const meta: Meta<RadioButtonGroupComponent> = {
  title: 'Components/mat-radio-button',
  component: RadioButtonGroupComponent,
  tags: ['autodocs'],
  args: { options, value: 'monthly', disabled: false, direction: 'horizontal', ariaLabel: 'Pay frequency' },
  argTypes: { direction: { control: 'inline-radio', options: ['horizontal', 'vertical'] } },
  parameters: {
    docs: { description: { component: 'Lets the user pick exactly one option. Hover, focus and pressed states are live.' } },
  },
};
export default meta;
type Story = StoryObj<RadioButtonGroupComponent>;

export const Default: Story = {};
export const Vertical: Story = { args: { direction: 'vertical' } };
export const NothingSelected: Story = { args: { value: null } };
export const OneOptionDisabled: Story = { args: { options: [...options.slice(0, 2), { ...options[2], disabled: true }] } };
export const Disabled: Story = { args: { disabled: true } };

/** Selected / unselected, with and without a label, enabled and disabled — as in the Figma kit. */
export const AllStates: Story = {
  decorators: [moduleMetadata({ imports: [RadioButtonGroupComponent] })],
  render: () => ({
    props: {
      noLabel: [{ value: 'a', label: '' }],
      withLabel: [{ value: 'a', label: 'Label' }],
    },
    template: `
      <div style="display:grid; grid-template-columns: repeat(4, max-content); gap:16px 40px; align-items:center">
        <ds-radio-group [options]="noLabel" value="a" ariaLabel="Selected" />
        <ds-radio-group [options]="noLabel" [value]="null" ariaLabel="Unselected" />
        <ds-radio-group [options]="noLabel" value="a" [disabled]="true" ariaLabel="Selected disabled" />
        <ds-radio-group [options]="noLabel" [value]="null" [disabled]="true" ariaLabel="Unselected disabled" />
        <ds-radio-group [options]="withLabel" value="a" />
        <ds-radio-group [options]="withLabel" [value]="null" />
        <ds-radio-group [options]="withLabel" value="a" [disabled]="true" />
        <ds-radio-group [options]="withLabel" [value]="null" [disabled]="true" />
      </div>`,
  }),
};
