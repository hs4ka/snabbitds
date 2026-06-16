import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    TextInputProps,
    ViewStyle,
} from 'react-native';
import tokens from '../tokens/tokens';

// ─────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────

/**
 * States — maps to Figma "States" property
 * default | focus | filled | error | disabled
 *
 * Note: "focus" is managed internally on focus/blur.
 * Pass state="error" to show the error style + errorText.
 * Pass state="disabled" or disabled=true to disable the field.
 * "filled" is derived automatically when the field has a value.
 */
export type TextFieldState = 'default' | 'focus' | 'filled' | 'error' | 'disabled';

/**
 * Size — maps to Figma "Size" property
 * 40 | 48 | 56
 */
export type TextFieldSize = 40 | 48 | 56;

export interface TextFieldProps extends Omit<TextInputProps, 'editable' | 'style'> {
    /** Field label shown above the input */
    label?: string;

    /** Helper text shown below the input (hidden when there is an error) */
    helperText?: string;

    /** Error message — shown below input; also switches the field to error state */
    errorText?: string;

    /** Figma "Size" property — 40 | 48 | 56 */
    size?: TextFieldSize;

    /** Explicitly override the visual state. Focus is managed internally. */
    state?: TextFieldState;

    /** Optional icon rendered on the left side of the input */
    icon?: React.ReactNode;

    /** Show the "Change" CTA on the right */
    showChangeAction?: boolean;

    /** Label for the change action (default: "Change") */
    changeLabel?: string;

    /** Callback when the "Change" CTA is tapped */
    onChangeTap?: () => void;

    /** When true the field is disabled */
    disabled?: boolean;
}

// ─────────────────────────────────────────
// ICON PRIMITIVES
// (replace with your real icon library)
// ─────────────────────────────────────────

/** Pencil/edit icon — rendered as inline SVG-like shape via View */
const PencilIcon = ({ color = tokens.colors.primary[600] }: { color?: string }) => (
    <View style={[iconStyles.pencil, { borderColor: color }]} />
);

/** Green checkmark badge */
const CheckIcon = () => (
    <View style={iconStyles.checkBadge}>
        <View style={iconStyles.checkInner} />
    </View>
);

/** Red ✕ badge */
const ErrorBadge = () => (
    <View style={iconStyles.errorBadge}>
        <View style={iconStyles.errorInnerH} />
        <View style={iconStyles.errorInnerV} />
    </View>
);

/** Generic left-side placeholder icon (circle) */
const DefaultIcon = ({ color }: { color: string }) => (
    <View style={[iconStyles.genericIcon, { borderColor: color }]} />
);

// ─────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────

function getBorderColor(effectiveState: TextFieldState): string {
    switch (effectiveState) {
        case 'focus':   return tokens.colors.primary[600];
        case 'error':   return tokens.colors.red[500];
        case 'filled':  return tokens.colors.gray[300];
        case 'disabled':return tokens.colors.gray[200];
        default:        return tokens.colors.gray[300];
    }
}

function getIconColor(effectiveState: TextFieldState): string {
    switch (effectiveState) {
        case 'focus':    return tokens.colors.primary[600];
        case 'error':    return tokens.colors.red[500];
        case 'disabled': return tokens.colors.gray[300];
        default:         return tokens.colors.gray[400];
    }
}

function getBorderWidth(effectiveState: TextFieldState): number {
    return effectiveState === 'focus' || effectiveState === 'error' ? 1.5 : 1;
}

// ─────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────

const TextField = ({
    label,
    helperText,
    errorText,
    size = 48,
    state,
    icon,
    showChangeAction = false,
    changeLabel = 'Change',
    onChangeTap,
    disabled = false,
    value,
    onChangeText,
    placeholder,
    ...rest
}: TextFieldProps) => {
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = useRef<TextInput>(null);

    // ── Derive effective state ──────────────
    const isDisabled = disabled || state === 'disabled';
    let effectiveState: TextFieldState;

    if (isDisabled) {
        effectiveState = 'disabled';
    } else if (errorText) {
        effectiveState = 'error';
    } else if (isFocused) {
        effectiveState = 'focus';
    } else if (value && value.length > 0) {
        effectiveState = 'filled';
    } else {
        effectiveState = state ?? 'default';
    }

    const borderColor = getBorderColor(effectiveState);
    const borderWidth = getBorderWidth(effectiveState);
    const iconColor   = getIconColor(effectiveState);

    // ── Container height per size ───────────
    const inputHeight = size; // 40 | 48 | 56

    // ── Font size per size ──────────────────
    const fontSize = size === 56
        ? tokens.fontSizes.bodyL    // 18
        : size === 48
            ? tokens.fontSizes.bodyM  // 16
            : tokens.fontSizes.bodyS; // 14

    // ── Right status badge ──────────────────
    const showCheckBadge = effectiveState === 'filled' && !errorText;
    const showErrorBadge = effectiveState === 'error';

    const containerStyle: ViewStyle = {
        borderWidth,
        borderColor,
        borderRadius: tokens.radii.lg,
        height: inputHeight,
        backgroundColor: isDisabled ? tokens.colors.gray[50] : tokens.colors.white,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: tokens.spacing[3],
    };

    return (
        <View style={styles.wrapper}>
            {/* Label */}
            {label ? (
                <Text
                    style={[
                        styles.label,
                        isDisabled && styles.labelDisabled,
                    ]}>
                    {label}
                </Text>
            ) : null}

            {/* Input row */}
            <TouchableOpacity
                activeOpacity={1}
                onPress={() => inputRef.current?.focus()}
                style={containerStyle}>

                {/* Left icon */}
                <View style={styles.leftIcon}>
                    {icon ?? <DefaultIcon color={iconColor} />}
                </View>

                {/* Text input */}
                <TextInput
                    ref={inputRef}
                    style={[
                        styles.input,
                        { fontSize, color: isDisabled ? tokens.colors.gray[400] : tokens.colors.gray[900] },
                    ]}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={tokens.colors.gray[400]}
                    editable={!isDisabled}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...rest}
                />

                {/* Right side: status badge + change action */}
                <View style={styles.rightSlot}>
                    {showCheckBadge && <CheckIcon />}
                    {showErrorBadge && <ErrorBadge />}

                    {showChangeAction && (
                        <TouchableOpacity
                            onPress={onChangeTap}
                            style={styles.changeAction}
                            disabled={isDisabled}
                            activeOpacity={0.7}>
                            {/* Pencil dot */}
                            <PencilIcon
                                color={
                                    isDisabled
                                        ? tokens.colors.gray[300]
                                        : tokens.colors.primary[600]
                                }
                            />
                            <Text
                                style={[
                                    styles.changeLabel,
                                    isDisabled && styles.changeLabelDisabled,
                                ]}>
                                {changeLabel}
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>
            </TouchableOpacity>

            {/* Helper / Error text */}
            {errorText ? (
                <View style={styles.helperRow}>
                    <View style={styles.helperDot} />
                    <Text style={[styles.helperText, styles.errorText]}>{errorText}</Text>
                </View>
            ) : helperText ? (
                <Text style={[styles.helperText, isDisabled && styles.helperTextDisabled]}>
                    {helperText}
                </Text>
            ) : null}
        </View>
    );
};

// ─────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────

const styles = StyleSheet.create({
    wrapper: {
        gap: tokens.spacing[1],     // 4px between label / input / helper
    },

    // ── Label ───────────────────────────────
    label: {
        fontFamily: tokens.fonts.medium,
        fontSize: tokens.fontSizes.bodyS,   // 14
        lineHeight: tokens.lineHeights.bodyS,
        color: tokens.colors.gray[700],
        marginBottom: tokens.spacing[1],
    },
    labelDisabled: {
        color: tokens.colors.gray[400],
    },

    // ── Input row ───────────────────────────
    leftIcon: {
        marginRight: tokens.spacing[2],    // 8
    },
    input: {
        flex: 1,
        fontFamily: tokens.fonts.regular,
        padding: 0,                        // remove default Android padding
    },
    rightSlot: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens.spacing[2],
        marginLeft: tokens.spacing[2],
    },

    // ── Change action ────────────────────────
    changeAction: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    changeLabel: {
        fontFamily: tokens.fonts.medium,
        fontSize: tokens.fontSizes.caption,   // 12
        color: tokens.colors.primary[600],
    },
    changeLabelDisabled: {
        color: tokens.colors.gray[300],
    },

    // ── Helper / Error ───────────────────────
    helperRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: tokens.spacing[1],
    },
    helperDot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        borderWidth: 1.5,
        borderColor: tokens.colors.red[500],
    },
    helperText: {
        fontFamily: tokens.fonts.regular,
        fontSize: tokens.fontSizes.caption,   // 12
        lineHeight: tokens.lineHeights.caption,
        color: tokens.colors.gray[500],
        marginTop: tokens.spacing[1],
    },
    helperTextDisabled: {
        color: tokens.colors.gray[300],
    },
    errorText: {
        color: tokens.colors.red[500],
        marginTop: 0,
    },
});

// ─────────────────────────────────────────
// ICON MINI-STYLES
// ─────────────────────────────────────────

const iconStyles = StyleSheet.create({
    // Generic left-icon placeholder (ring)
    genericIcon: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 1.5,
    },

    // Pencil icon placeholder (small square)
    pencil: {
        width: 11,
        height: 11,
        borderWidth: 1.5,
        borderRadius: 2,
        transform: [{ rotate: '45deg' }],
    },

    // ✓ badge
    checkBadge: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: tokens.colors.green[600],
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkInner: {
        width: 8,
        height: 5,
        borderLeftWidth: 2,
        borderBottomWidth: 2,
        borderColor: tokens.colors.white,
        transform: [{ rotate: '-45deg' }, { translateY: -1 }],
    },

    // ✕ badge
    errorBadge: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: tokens.colors.red[500],
        alignItems: 'center',
        justifyContent: 'center',
    },
    errorInnerH: {
        position: 'absolute',
        width: 9,
        height: 2,
        backgroundColor: tokens.colors.white,
        borderRadius: 1,
        transform: [{ rotate: '45deg' }],
    },
    errorInnerV: {
        position: 'absolute',
        width: 9,
        height: 2,
        backgroundColor: tokens.colors.white,
        borderRadius: 1,
        transform: [{ rotate: '-45deg' }],
    },
});

export default TextField;
