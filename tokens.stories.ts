import type { Meta, StoryObj } from '@storybook/angular-vite';
import { TokensComponent } from './tokens.component';

const meta: Meta<TokensComponent> = {
  title: 'Foundations/Tokens',
  component: TokensComponent,
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Colour and typography tokens from the Figma kit, read live from the page so they always match what the components use. Edit them in `src/styles/_figma-tokens.scss`.' } },
  },
};
export default meta;

export const ColourAndTypography: StoryObj<TokensComponent> = {};
