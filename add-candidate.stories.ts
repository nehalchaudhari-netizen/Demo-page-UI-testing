import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { AddCandidateComponent } from './add-candidate.component';

const meta: Meta<AddCandidateComponent> = {
  title: 'Pages/Add candidate',
  component: AddCandidateComponent,
  tags: ['autodocs'],
  args: { submitted: fn() },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Form for adding a job candidate, built from the mat-form-field, mat-radio-button, mat-checkbox and mat-flat-button components. Required fields are checked when the form is submitted; the Actions tab shows the submitted candidate.' } },
  },
};
export default meta;
type Story = StoryObj<AddCandidateComponent>;

/** The empty form, ready to fill in. */
export const Default: Story = {};

/** Submitting the empty form shows every validation message. */
export const ValidationErrors: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /add candidate/i }));
    await expect(canvas.getByText('Enter a first name')).toBeInTheDocument();
  },
};

/** Filling in the form and submitting it adds the candidate. */
export const SuccessfulSubmit: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('textbox', { name: /first name/i }), 'Priya');
    await userEvent.type(canvas.getByRole('textbox', { name: /last name/i }), 'Sharma');
    await userEvent.type(canvas.getByRole('textbox', { name: /email/i }), 'priya.sharma@example.com');
    await userEvent.type(canvas.getByRole('textbox', { name: /phone/i }), '+91 98765 43210');
    await userEvent.type(canvas.getByRole('textbox', { name: /position/i }), 'Payroll Analyst');
    await userEvent.type(canvas.getByRole('spinbutton', { name: /experience/i }), '4');
    await userEvent.click(canvas.getByRole('radio', { name: 'Contract' }));
    await userEvent.click(canvas.getByRole('checkbox'));
    await userEvent.click(canvas.getByRole('button', { name: /add candidate/i }));
    await expect(args.submitted).toHaveBeenCalled();
    await expect(canvas.getByRole('status')).toHaveTextContent('Priya Sharma has been added');
  },
};
