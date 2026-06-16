import React from 'react';
import { View, StyleSheet } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react-native';
import ProgressBar from './ProgressBar';
import tokens from '../tokens/tokens';

const meta: Meta<typeof ProgressBar> = {
    title: 'Components/ProgressBar',
    component: ProgressBar,
    decorators: [
        Story => (
            <View style={styles.container}>
                <Story />
            </View>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof ProgressBar>;

// ─────────────────────────────────────────
// LINEAR — NEUTRAL
// ─────────────────────────────────────────

export const Linear0: Story = {
    args: {
        value: 0,
        type: 'linear',
        color: 'neutral',
        size: 'md',
    },
};

export const Linear25: Story = {
    args: { ...Linear0.args, value: 25 },
};

export const Linear50: Story = {
    args: { ...Linear0.args, value: 50 },
};

export const Linear75: Story = {
    args: { ...Linear0.args, value: 75 },
};

export const Linear100: Story = {
    args: { ...Linear0.args, value: 100 },
};

// ─────────────────────────────────────────
// LINEAR — WITH INDICATOR
// ─────────────────────────────────────────

export const LinearWithIndicator: Story = {
    args: {
        value: 50,
        type: 'linear',
        color: 'neutral',
        size: 'md',
        showIndicator: true,
    },
};

// ─────────────────────────────────────────
// LINEAR — PRIMARY COLOR
// ─────────────────────────────────────────

export const LinearPrimary: Story = {
    args: {
        value: 66,
        type: 'linear',
        color: 'primary',
        size: 'md',
    },
};

// ─────────────────────────────────────────
// SIZES
// ─────────────────────────────────────────

export const SizeSm: Story = {
    args: { value: 60, type: 'linear', color: 'neutral', size: 'sm' },
};

export const SizeMd: Story = {
    args: { value: 60, type: 'linear', color: 'neutral', size: 'md' },
};

export const SizeLg: Story = {
    args: { value: 60, type: 'linear', color: 'neutral', size: 'lg' },
};

// ─────────────────────────────────────────
// SEGMENTED — NEUTRAL
// ─────────────────────────────────────────

export const Segmented0of4: Story = {
    args: {
        value: 0,
        type: 'segmented',
        segments: 4,
        color: 'neutral',
        size: 'md',
    },
};

export const Segmented1of4: Story = {
    args: { ...Segmented0of4.args, value: 25 },
};

export const Segmented2of4: Story = {
    args: { ...Segmented0of4.args, value: 50 },
};

export const Segmented3of4: Story = {
    args: { ...Segmented0of4.args, value: 75 },
};

export const Segmented4of4: Story = {
    args: { ...Segmented0of4.args, value: 100 },
};

// ─────────────────────────────────────────
// SEGMENTED — PRIMARY
// ─────────────────────────────────────────

export const Segmented5StepsPrimary: Story = {
    args: {
        value: 40,
        type: 'segmented',
        segments: 5,
        color: 'primary',
        size: 'md',
    },
};

const styles = StyleSheet.create({
    container: {
        padding: tokens.spacing[5],
        paddingVertical: tokens.spacing[8],
        backgroundColor: tokens.colors.white,
        flex: 1,
        justifyContent: 'center',
    },
});
