import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react-native';
import { ToastProvider, useToast } from './Toast';
import tokens from '../tokens/tokens';

// ─────────────────────────────────────────
// WRAPPER — triggers a toast on mount
// ─────────────────────────────────────────

interface ToastTriggerProps {
    type: 'success' | 'error' | 'info' | 'warning';
    message: string;
    duration?: number;
}

const ToastTrigger = ({ type, message, duration }: ToastTriggerProps) => {
    const { showToast } = useToast();

    useEffect(() => {
        // Small delay so the story renders first
        const t = setTimeout(() => showToast({ type, message, duration }), 300);
        return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [type, message]);

    return null;
};

// ─────────────────────────────────────────
// META
// ─────────────────────────────────────────

const meta: Meta<ToastTriggerProps> = {
    title: 'Components/Toast',
    component: ToastTrigger,
    decorators: [
        (Story, ctx) => (
            <ToastProvider>
                <View style={styles.container}>
                    <Story {...ctx} />
                </View>
            </ToastProvider>
        ),
    ],
};

export default meta;

type Story = StoryObj<ToastTriggerProps>;

// ─────────────────────────────────────────
// STORIES
// ─────────────────────────────────────────

export const Success: Story = {
    args: {
        type: 'success',
        message: 'PAN Verification Successful!',
        duration: 5000,
    },
};

export const Error: Story = {
    args: {
        type: 'error',
        message: 'PAN Verification Failed!',
        duration: 5000,
    },
};

export const Info: Story = {
    args: {
        type: 'info',
        message: 'Your profile is currently under review.',
        duration: 5000,
    },
};

export const Warning: Story = {
    args: {
        type: 'warning',
        message: 'Session will expire in 5 minutes.',
        duration: 5000,
    },
};

export const LongMessage: Story = {
    args: {
        type: 'success',
        message: 'Your KYC documents have been submitted successfully and are under review.',
        duration: 6000,
    },
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: tokens.colors.gray[100],
        justifyContent: 'center',
        alignItems: 'center',
    },
});
