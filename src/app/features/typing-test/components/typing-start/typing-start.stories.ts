import type { Meta, StoryObj } from '@storybook/angular';
import { TypingStart } from './typing-start';

const meta: Meta<TypingStart> = {
    title: 'Features/TypingTest/TypingStart',
    component: TypingStart,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<TypingStart>;
export const Default: Story = {};
