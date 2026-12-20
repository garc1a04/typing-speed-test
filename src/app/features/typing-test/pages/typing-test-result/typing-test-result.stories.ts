import type { Meta, StoryObj } from '@storybook/angular';
import { TypingTestResult } from './typing-test-result';

const meta: Meta<TypingTestResult> = {
  title: 'Features/TypingTest/TypingTestResult',
  component: TypingTestResult,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<TypingTestResult>;

export const Default: Story = {
  args: {
    wpm: 85,
    accuracy: 96,
    correctChars: 120,
    incorrectChars: 5,
    isNewPersonalBest: false,
    personalBestScore: 92,
  },
};

export const NewPersonalBest: Story = {
  args: {
    wpm: 102,
    accuracy: 99,
    correctChars: 148,
    incorrectChars: 1,
    isNewPersonalBest: true,
    personalBestScore: 102,
  },
};
