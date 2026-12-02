import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { CheckboxComponent } from './checkbox.component';

const meta: Meta<CheckboxComponent> = {
  title: 'Components/mat-checkbox',
  component: CheckboxComponent,
  tags: ['autodocs'],
  args: { label: 'Label', checked: true, indeterminate: false, disabled: false, labelPosition: 'after' },
  argTypes: { labelPosition: { control: 'inline-radio', options: ['after', 'before'] } },
  parameters: {
    docs: { description: { component: 'Turns an option on or off. Hover, focus and pressed states are live.' } },
  },
};
export default meta;
type Story = StoryObj<CheckboxComponent>;

export const Selected: Story = {};
export const Unselected: Story = { args: { checked: false } };
export const Indeterminate: Story = { args: { checked: false, indeterminate: true } };
export const WithoutLabel: Story = { args: { label: '', ariaLabel: 'Select row' } };
export const Disabled: Story = { args: { disabled: true } };

/** Selected, indeterminate and unselected, with and without a label — as in the Figma kit. */
export const AllStates: Story = {
  decorators: [moduleMetadata({ imports: [CheckboxComponent] })],
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns: repeat(4, max-content); gap:16px 40px; align-items:center">
        <ds-checkbox label="" ariaLabel="Selected" [checked]="true" />
        <ds-checkbox label="" ariaLabel="Indeterminate" [indeterminate]="true" />
        <ds-checkbox label="" ariaLabel="Unselected" />
        <ds-checkbox label="" ariaLabel="Disabled" [checked]="true" [disabled]="true" />
        <ds-checkbox label="Label" [checked]="true" />
        <ds-checkbox label="Label" [indeterminate]="true" />
        <ds-checkbox label="Label" />
        <ds-checkbox label="Label" [checked]="true" [disabled]="true" />
      </div>`,
  }),
};
