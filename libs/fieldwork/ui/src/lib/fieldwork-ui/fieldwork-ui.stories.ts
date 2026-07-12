import type { Meta, StoryObj } from '@storybook/angular';
import { expect, userEvent, within } from 'storybook/test';
import { FieldworkUi } from './fieldwork-ui';

const meta: Meta<FieldworkUi> = {
  component: FieldworkUi,
  title: 'Fieldwork/Primitive',
  parameters: { a11y: { test: 'error' } },
};
export default meta;
type Story = StoryObj<FieldworkUi>;

export const FoundationProof: Story = { args: { label: 'Open annotation' } };
export const KeyboardAccessible: Story = {
  args: { label: 'Open annotation' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
  },
};
