import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ViewStyle,
} from 'react-native';
import tokens from '../tokens/tokens';

// ─────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────

/** Left badge — employee's attendance status */
export type AttendanceStatus = 'present' | 'absent';

/**
 * Right badge — computed shift outcome
 * fullShift | missedFullShift | noShow | falseAttendance
 */
export type ShiftType =
    | 'fullShift'
    | 'missedFullShift'
    | 'noShow'
    | 'falseAttendance';

/**
 * Per-time-entry state
 * verified  → green ✓
 * error     → red ✕
 * warning   → yellow ⚠
 * missing   → "—" placeholder
 */
export type TimeEntryStatus = 'verified' | 'error' | 'warning' | 'missing';

export interface AttendanceCardProps {
    /** Employee attendance status (left header badge) */
    attendanceStatus: AttendanceStatus;

    /** Shift outcome (right header badge) */
    shiftType: ShiftType;

    /**
     * Normal shift timing string, e.g. "7:00 AM - 12:00 PM"
     * If a shift change occurred supply oldShiftTiming + newShiftTiming instead.
     */
    shiftTiming?: string;

    /** Original shift timing before change */
    oldShiftTiming?: string;

    /** Updated shift timing after change */
    newShiftTiming?: string;

    /** Login time string, e.g. "6:40 AM". Omit when missing. */
    loginTime?: string;

    /** Status icon shown next to login time */
    loginStatus?: TimeEntryStatus;

    /** Logout time string, e.g. "11:50 AM". Omit when missing. */
    logoutTime?: string;

    /** Status icon shown next to logout time */
    logoutStatus?: TimeEntryStatus;

    /** Renders the card in a muted / inactive state */
    disabled?: boolean;

    /** Optional additional container style */
    style?: ViewStyle;
}

// ─────────────────────────────────────────
// DESIGN TOKENS PER VARIANT
// ─────────────────────────────────────────

const attendanceTokens: Record<
    AttendanceStatus,
    { bg: string; text: string }
> = {
    present: { bg: tokens.colors.green[600],  text: tokens.colors.white },
    absent:  { bg: tokens.colors.red[500],    text: tokens.colors.white },
};

const shiftTokens: Record<
    ShiftType,
    { bg: string; text: string }
> = {
    fullShift:        { bg: tokens.colors.green[700],  text: tokens.colors.white },
    missedFullShift:  { bg: tokens.colors.red[500],    text: tokens.colors.white },
    noShow:           { bg: tokens.colors.red[600],    text: tokens.colors.white },
    falseAttendance:  { bg: tokens.colors.red[600],    text: tokens.colors.white },
};

const attendanceLabel: Record<AttendanceStatus, string> = {
    present: 'Present',
    absent:  'Absent',
};

const shiftLabel: Record<ShiftType, string> = {
    fullShift:       'Full Shift',
    missedFullShift: 'Missed Full Shift',
    noShow:          'No Show',
    falseAttendance: 'False Attendance',
};

// ─────────────────────────────────────────
// ICON COMPONENTS
// ─────────────────────────────────────────

/** Green ✓ badge */
const CheckIcon = () => (
    <View style={[iconStyles.badge, { backgroundColor: tokens.colors.green[600] }]}>
        <View style={iconStyles.checkL} />
        <View style={iconStyles.checkR} />
    </View>
);

/** Red ✕ badge */
const CrossIcon = () => (
    <View style={[iconStyles.badge, { backgroundColor: tokens.colors.red[500] }]}>
        <View style={[iconStyles.crossBar, { transform: [{ rotate: '45deg' }] }]} />
        <View style={[iconStyles.crossBar, { transform: [{ rotate: '-45deg' }] }]} />
    </View>
);

/** Yellow ⚠ badge */
const WarnIcon = () => (
    <View style={[iconStyles.badge, { backgroundColor: tokens.colors.yellow[500] }]}>
        <Text style={iconStyles.warnText}>!</Text>
    </View>
);

/** Clock ring (shift timing) */
const ClockIcon = ({ color }: { color: string }) => (
    <View style={[iconStyles.clock, { borderColor: color }]}>
        <View style={[iconStyles.clockHand, { backgroundColor: color }]} />
        <View style={[iconStyles.clockMinute, { backgroundColor: color }]} />
    </View>
);

function TimeStatusIcon({
    status,
    disabled,
}: {
    status: TimeEntryStatus;
    disabled?: boolean;
}) {
    if (disabled) return <View style={iconStyles.badge} />;
    switch (status) {
        case 'verified': return <CheckIcon />;
        case 'error':    return <CrossIcon />;
        case 'warning':  return <WarnIcon />;
        case 'missing':  return <View style={iconStyles.badge} />;
    }
}

// ─────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────

/** A single time row: [icon] [label] [spacer] [value | warning chip | "—"] */
interface TimeRowProps {
    icon: React.ReactNode;
    label: string;
    value?: string;
    status: TimeEntryStatus;
    disabled?: boolean;
}

const TimeRow = ({ icon, label, value, status, disabled }: TimeRowProps) => {
    const textColor = disabled ? tokens.colors.gray[400] : tokens.colors.gray[700];
    const valueColor = disabled ? tokens.colors.gray[400] : tokens.colors.gray[900];

    return (
        <View style={styles.timeRow}>
            <View style={styles.timeLeft}>
                {icon}
                <Text style={[styles.timeLabel, { color: textColor }]}>{label}</Text>
            </View>

            <View style={styles.timeRight}>
                {status === 'warning' && value ? (
                    <View style={styles.warningChip}>
                        <WarnIcon />
                        <Text style={styles.warningChipText}>Warning</Text>
                    </View>
                ) : status === 'missing' || !value ? (
                    <Text style={[styles.timeValue, { color: tokens.colors.gray[300] }]}>—</Text>
                ) : (
                    <Text style={[styles.timeValue, { color: valueColor }]}>{value}</Text>
                )}
            </View>
        </View>
    );
};

// ─────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────

const AttendanceCard = ({
    attendanceStatus,
    shiftType,
    shiftTiming,
    oldShiftTiming,
    newShiftTiming,
    loginTime,
    loginStatus   = 'missing',
    logoutTime,
    logoutStatus  = 'missing',
    disabled      = false,
    style,
}: AttendanceCardProps) => {
    const aTokens  = attendanceTokens[attendanceStatus];
    const sTokens  = shiftTokens[shiftType];
    const hasShiftChange = Boolean(oldShiftTiming && newShiftTiming);

    const clockColor = disabled
        ? tokens.colors.gray[400]
        : tokens.colors.gray[500];

    // Muted header colors when disabled
    const headerLeftBg  = disabled ? tokens.colors.gray[300] : aTokens.bg;
    const headerRightBg = disabled ? tokens.colors.gray[200] : sTokens.bg;

    return (
        <View style={[styles.card, style]}>

            {/* ── Header ───────────────────────── */}
            <View style={styles.header}>
                {/* Left — attendance status */}
                <View style={[styles.headerBadge, { backgroundColor: headerLeftBg }]}>
                    {/* Small dot indicator */}
                    <View style={[styles.statusDot, {
                        backgroundColor: disabled
                            ? tokens.colors.gray[100]
                            : tokens.colors.white,
                        borderColor: disabled
                            ? tokens.colors.gray[100]
                            : tokens.colors.white,
                    }]} />
                    <Text style={[styles.headerText, {
                        color: disabled ? tokens.colors.gray[100] : tokens.colors.white,
                    }]}>
                        {attendanceLabel[attendanceStatus]}
                    </Text>
                </View>

                {/* Right — shift type */}
                <View style={[styles.headerBadge, styles.headerBadgeRight, {
                    backgroundColor: headerRightBg,
                }]}>
                    {/* Checkmark icon for fullShift, otherwise dash */}
                    {shiftType === 'fullShift' && !disabled && (
                        <View style={styles.shiftCheckWrap}>
                            <View style={iconStyles.checkL} />
                            <View style={iconStyles.checkR} />
                        </View>
                    )}
                    {shiftType !== 'fullShift' && !disabled && (
                        <View style={[styles.shiftDot, { backgroundColor: sTokens.text }]} />
                    )}
                    <Text style={[styles.headerText, {
                        color: disabled ? tokens.colors.gray[400] : sTokens.text,
                    }]}>
                        {shiftLabel[shiftType]}
                    </Text>
                </View>
            </View>

            {/* ── Divider ──────────────────────── */}
            <View style={styles.divider} />

            {/* ── Body ─────────────────────────── */}
            <View style={styles.body}>

                {/* Shift Timing */}
                {hasShiftChange ? (
                    <>
                        <View style={styles.timeRow}>
                            <View style={styles.timeLeft}>
                                <ClockIcon color={clockColor} />
                                <View>
                                    <Text style={[styles.shiftChangeLabel, { color: tokens.colors.gray[400] }]}>
                                        Old Shift Timing (Sh)
                                    </Text>
                                    <Text style={[styles.shiftChangeLabel, { color: tokens.colors.gray[400] }]}>
                                        New Shift Timing (Sh)
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.timeRight}>
                                <Text style={[styles.timeValue, {
                                    color: disabled ? tokens.colors.gray[400] : tokens.colors.gray[400],
                                    textDecorationLine: 'line-through',
                                }]}>
                                    {oldShiftTiming}
                                </Text>
                                <Text style={[styles.timeValue, {
                                    color: disabled ? tokens.colors.gray[400] : tokens.colors.gray[900],
                                }]}>
                                    {newShiftTiming}
                                </Text>
                            </View>
                        </View>
                    </>
                ) : (
                    <TimeRow
                        icon={<ClockIcon color={clockColor} />}
                        label="Shift Timing (Sh)"
                        value={shiftTiming}
                        status={shiftTiming ? 'verified' : 'missing'}
                        disabled={disabled}
                    />
                )}

                {/* Login Time */}
                <TimeRow
                    icon={
                        <TimeStatusIcon
                            status={loginStatus}
                            disabled={disabled}
                        />
                    }
                    label="Login Time"
                    value={loginTime}
                    status={loginStatus}
                    disabled={disabled}
                />

                {/* Logout Time */}
                <TimeRow
                    icon={
                        <TimeStatusIcon
                            status={logoutStatus}
                            disabled={disabled}
                        />
                    }
                    label="Logout Time"
                    value={logoutTime}
                    status={logoutStatus}
                    disabled={disabled}
                />
            </View>
        </View>
    );
};

// ─────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────

const styles = StyleSheet.create({
    card: {
        borderRadius: tokens.radii.lg,          // 12
        backgroundColor: tokens.colors.white,
        overflow: 'hidden',
        ...tokens.shadows.md,
    },

    // ── Header ────────────────────────────
    header: {
        flexDirection: 'row',
    },
    headerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: tokens.spacing[2],     // 8
        paddingHorizontal: tokens.spacing[3],   // 12
        gap: tokens.spacing[1],                 // 4
    },
    headerBadgeRight: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    headerText: {
        fontFamily: tokens.fonts.semiBold,
        fontSize: tokens.fontSizes.caption,     // 12
        lineHeight: tokens.lineHeights.caption,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        borderWidth: 1.5,
    },
    shiftDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    shiftCheckWrap: {
        width: 14,
        height: 14,
        position: 'relative',
    },

    // ── Divider ───────────────────────────
    divider: {
        height: 1,
        backgroundColor: tokens.colors.gray[100],
    },

    // ── Body ──────────────────────────────
    body: {
        paddingHorizontal: tokens.spacing[3],   // 12
        paddingVertical: tokens.spacing[2],     // 8
        gap: tokens.spacing[2],                 // 8
    },

    // ── Time Row ──────────────────────────
    timeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 22,
    },
    timeLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens.spacing[2],                 // 8
        flex: 1,
    },
    timeRight: {
        alignItems: 'flex-end',
    },
    timeLabel: {
        fontFamily: tokens.fonts.regular,
        fontSize: tokens.fontSizes.caption,     // 12
        lineHeight: tokens.lineHeights.caption,
        color: tokens.colors.gray[600],
    },
    timeValue: {
        fontFamily: tokens.fonts.semiBold,
        fontSize: tokens.fontSizes.caption,     // 12
        lineHeight: tokens.lineHeights.caption,
        color: tokens.colors.gray[900],
    },
    shiftChangeLabel: {
        fontFamily: tokens.fonts.regular,
        fontSize: tokens.fontSizes.caption,
        lineHeight: 18,
    },

    // ── Warning chip ──────────────────────
    warningChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: tokens.colors.yellow[50],
        borderWidth: 1,
        borderColor: tokens.colors.yellow[300],
        borderRadius: tokens.radii.sm,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    warningChipText: {
        fontFamily: tokens.fonts.semiBold,
        fontSize: 10,
        color: tokens.colors.yellow[700],
    },
});

// ─────────────────────────────────────────
// ICON STYLES
// ─────────────────────────────────────────

const iconStyles = StyleSheet.create({
    badge: {
        width: 16,
        height: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },

    // ✓
    checkL: {
        position: 'absolute',
        width: 1.5,
        height: 5,
        backgroundColor: tokens.colors.white,
        borderRadius: 1,
        bottom: 4,
        left: 5,
        transform: [{ rotate: '45deg' }],
    },
    checkR: {
        position: 'absolute',
        width: 1.5,
        height: 8,
        backgroundColor: tokens.colors.white,
        borderRadius: 1,
        bottom: 3,
        right: 4,
        transform: [{ rotate: '-45deg' }],
    },

    // ✕
    crossBar: {
        position: 'absolute',
        width: 8,
        height: 1.5,
        backgroundColor: tokens.colors.white,
        borderRadius: 1,
    },

    // ⚠
    warnText: {
        color: tokens.colors.white,
        fontFamily: 'Outfit-Bold',
        fontSize: 10,
        lineHeight: 11,
    },

    // 🕐 Clock
    clock: {
        width: 14,
        height: 14,
        borderRadius: 7,
        borderWidth: 1.5,
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    clockHand: {
        position: 'absolute',
        width: 1.5,
        height: 4,
        borderRadius: 1,
        bottom: '50%',
        left: '50%',
        marginLeft: -0.75,
        marginBottom: 0,
    },
    clockMinute: {
        position: 'absolute',
        width: 3,
        height: 1.5,
        borderRadius: 1,
        top: '50%',
        left: '50%',
        marginTop: -0.75,
    },
});

export default AttendanceCard;
