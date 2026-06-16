import React from 'react';
import { View, StyleSheet } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react-native';
import AttendanceCard from './AttendanceCard';
import tokens from '../tokens/tokens';

const meta: Meta<typeof AttendanceCard> = {
    title: 'Components/AttendanceCard',
    component: AttendanceCard,
    decorators: [
        Story => (
            <View style={styles.container}>
                <Story />
            </View>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof AttendanceCard>;

// ─────────────────────────────────────────
// PRESENT VARIANTS
// ─────────────────────────────────────────

export const PresentFullShift: Story = {
    args: {
        attendanceStatus: 'present',
        shiftType: 'fullShift',
        shiftTiming: '7:00 AM - 12:00 PM',
        loginTime: '6:40 AM',
        loginStatus: 'verified',
        logoutTime: '11:50 AM',
        logoutStatus: 'verified',
    },
};

export const PresentShiftChange: Story = {
    args: {
        attendanceStatus: 'present',
        shiftType: 'fullShift',
        oldShiftTiming: '7:00 AM - 12:00 PM',
        newShiftTiming: '9:00 AM - 12:00 PM',
        loginTime: '6:40 AM',
        loginStatus: 'verified',
        logoutTime: '11:50 AM',
        logoutStatus: 'verified',
    },
};

export const PresentMissedFullShift: Story = {
    args: {
        attendanceStatus: 'present',
        shiftType: 'missedFullShift',
        shiftTiming: '7:00 AM - 12:00 PM',
        loginTime: '6:40 AM',
        loginStatus: 'verified',
        logoutTime: '11:50 AM',
        logoutStatus: 'verified',
    },
};

export const PresentWarningLogout: Story = {
    args: {
        attendanceStatus: 'present',
        shiftType: 'fullShift',
        shiftTiming: '7:00 AM - 12:00 PM',
        loginTime: '6:40 AM',
        loginStatus: 'verified',
        logoutTime: '12:40 AM',
        logoutStatus: 'warning',
    },
};

export const PresentLoginError: Story = {
    args: {
        attendanceStatus: 'present',
        shiftType: 'fullShift',
        shiftTiming: '7:00 AM - 12:00 PM',
        loginTime: '7:11 AM',
        loginStatus: 'error',
        logoutTime: '12:10 AM',
        logoutStatus: 'verified',
    },
};

// ─────────────────────────────────────────
// ABSENT VARIANTS
// ─────────────────────────────────────────

export const AbsentFalseAttendance: Story = {
    args: {
        attendanceStatus: 'absent',
        shiftType: 'falseAttendance',
        shiftTiming: '9:00 AM - 12:00 PM',
        loginStatus: 'missing',
        logoutStatus: 'missing',
    },
};

export const AbsentNoShow: Story = {
    args: {
        attendanceStatus: 'absent',
        shiftType: 'noShow',
        shiftTiming: '9:00 AM - 12:00 PM',
        loginStatus: 'missing',
        logoutStatus: 'missing',
    },
};

// ─────────────────────────────────────────
// DISABLED / INACTIVE
// ─────────────────────────────────────────

export const Disabled: Story = {
    args: {
        ...PresentMissedFullShift.args,
        disabled: true,
    },
};

const styles = StyleSheet.create({
    container: {
        padding: tokens.spacing[5],
        backgroundColor: tokens.colors.gray[100],
        flex: 1,
        justifyContent: 'center',
    },
});
