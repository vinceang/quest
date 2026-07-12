import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, within } from 'storybook/test';
import { MorrowUi } from './morrow-ui';

const meta: Meta<MorrowUi> = {
  component: MorrowUi,
  title: 'Morrow/Primitive',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj<MorrowUi>;

export const FoundationProof: Story = { args: { label: 'Discover Morrow' } };
export const KeyboardAccessible: Story = {
  args: { label: 'Discover Morrow' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
  },
};
