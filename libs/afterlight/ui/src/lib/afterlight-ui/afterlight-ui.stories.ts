import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, within } from 'storybook/test';
import { AfterlightUi } from './afterlight-ui';

const meta: Meta<AfterlightUi> = {
  component: AfterlightUi,
  title: 'Afterlight/Primitive',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj<AfterlightUi>;

export const FoundationProof: Story = { args: { label: 'Friday · 22:30' } };
export const KeyboardAccessible: Story = {
  args: { label: 'Friday · 22:30' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
  },
};
