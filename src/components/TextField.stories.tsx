import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react-native';
import TextField from './TextField';
import tokens from '../tokens/tokens';

const meta: Meta<typeof TextField> = {
    title: 'Components/TextField',
    component: TextField,
    decorators: [
        Story => (
            <View style={styles.container}>
                <Story />
            </View>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof TextField>;

// ─────────────────────────────────────────
// STATE STORIES
// ─────────────────────────────────────────

export const Default: Story = {
    args: {
        label: 'Full Name',
        placeholder: 'Enter your full name',
        helperText: 'This will appear on your profile',
        size: 48,
        showChangeAction: true,
    },
};

export const Filled: Story = {
    args: {
        ...Default.args,
        label: 'Mobile Number',
        placeholder: undefined,
        helperText: "We'll send an OTP to verify",
        value: 'Radhika Sharma',
    },
};

export const Error: Story = {
    args: {
        ...Default.args,
        label: 'Full Name',
        value: 'BYDPC0243F',
        errorText: 'Please enter a valid PAN',
        helperText: undefined,
    },
};

export const Disabled: Story = {
    args: {
        ...Default.args,
        label: 'Full Name',
        value: 'BYDPC0243F',
        helperText: 'Please enter a valid PAN',
        disabled: true,
    },
};

// ─────────────────────────────────────────
// SIZE STORIES
// ─────────────────────────────────────────

export const Size56: Story = {
    args: {
        ...Default.args,
        label: 'Full Name',
        size: 56,
    },
};

export const Size48: Story = {
    args: {
        ...Default.args,
        label: 'Email Address',
        placeholder: 'you@example.com',
        size: 48,
    },
};

export const Size40: Story = {
    args: {
        ...Default.args,
        label: 'Mobile Number',
        placeholder: '+91 00000 00000',
        size: 40,
    },
};

// ─────────────────────────────────────────
// VARIANT STORIES
// ─────────────────────────────────────────

export const WithChangeAction: Story = {
    args: {
        ...Filled.args,
        showChangeAction: true,
    },
};

export const WithoutChangeAction: Story = {
    args: {
        ...Filled.args,
        showChangeAction: false,
    },
};

// ─────────────────────────────────────────
// INTERACTIVE STORY (controlled)
// ─────────────────────────────────────────

export const Interactive: Story = {
    render: args => {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const [value, setValue] = useState('');
        return <TextField {...args} value={value} onChangeText={setValue} />;
    },
    args: {
        label: 'Email Address',
        placeholder: 'you@example.com',
        helperText: "We'll send a verification email",
        showChangeAction: true,
        size: 48,
    },
};

const styles = StyleSheet.create({
    container: {
        padding: tokens.spacing[5],
        backgroundColor: tokens.colors.white,
        flex: 1,
        justifyContent: 'center',
    },
});
