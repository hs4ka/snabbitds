import React from 'react';
import { View, StyleSheet } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react-native';
import Button from './Button';
import tokens from '../tokens/tokens';

const meta: Meta<typeof Button> = {
    title: 'Components/Button',
    component: Button,
    decorators: [
        Story => (
            <View style={styles.container}>
                <Story />
            </View>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
    args: {
        label: 'Get Started',
        variant: 'primary',
        size: 'md',
        disabled: false,
        loading: false,
        fullWidth: false,
        onPress: () => { },
    },
};

export const Secondary: Story = {
    args: {
        ...Primary.args,
        label: 'Learn More',
        variant: 'secondary',
    },
};

export const Outline: Story = {
    args: {
        ...Primary.args,
        label: 'View Details',
        variant: 'outline',
    },
};

export const Ghost: Story = {
    args: {
        ...Primary.args,
        label: 'Skip',
        variant: 'ghost',
    },
};

export const Small: Story = {
    args: {
        ...Primary.args,
        label: 'Small Button',
        size: 'sm',
    },
};

export const Large: Story = {
    args: {
        ...Primary.args,
        label: 'Large Button',
        size: 'lg',
    },
};

export const Loading: Story = {
    args: {
        ...Primary.args,
        label: 'Loading',
        loading: true,
    },
};

export const Disabled: Story = {
    args: {
        ...Primary.args,
        label: 'Disabled',
        disabled: true,
    },
};

export const FullWidth: Story = {
    args: {
        ...Primary.args,
        label: 'Continue',
        fullWidth: true,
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