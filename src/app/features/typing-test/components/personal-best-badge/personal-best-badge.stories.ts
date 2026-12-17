import type { Meta, StoryObj } from '@storybook/angular';
import { PersonalBestBadge } from './personal-best-badge';

const meta: Meta<PersonalBestBadge> = {
    title: 'Features/TypingTest/PersonalBestBadge',
    component: PersonalBestBadge,
    tags: ['autodocs'],
    argTypes: {
        score: {
            control: { type: 'number', min: 0, max: 300 },
            description: 'Pontuação de WPM (Words Per Minute) do usuário',
        },
    },
};

export default meta;
type Story = StoryObj<PersonalBestBadge>;

export const Default: Story = {};