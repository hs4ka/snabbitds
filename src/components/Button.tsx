import React from 'react';
import {
    TouchableOpacity,
    Text,
    ActivityIndicator,
    StyleSheet,
    ViewStyle,
    TextStyle,
    View,
} from 'react-native';
import tokens from '../tokens/tokens';

// ─────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────

/**
 * Style (Variant) — maps to Figma "Style" property
 * primary | secondary | tertiary | neutralFilled | neutralStroke
 * | destructive | success | linkButton | textButton
 */
export type ButtonVariant =
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'neutralFilled'
    | 'neutralStroke'
    | 'destructive'
    | 'success'
    | 'linkButton'
    | 'textButton';

/**
 * Size — maps to Figma "Size" property
 * L (56) | M (48) | S (40) | XS (32)
 */
export type ButtonSize = 'L' | 'M' | 'S' | 'XS';

/**
 * Content — maps to Figma "Content" property
 * default | iconBoth | iconLeft | iconRight | iconOnly
 */
export type ButtonContent = 'default' | 'iconBoth' | 'iconLeft' | 'iconRight' | 'iconOnly';

/**
 * State — maps to Figma "State" property
 * active | disabled | loading
 * Note: "disabled" and "loading" are also exposed as boolean props for convenience.
 */
export type ButtonState = 'active' | 'disabled' | 'loading';

export interface ButtonProps {
    /** Button label text (not rendered for iconOnly content) */
    label?: string;
    onPress: () => void;

    /** Figma "Style" property */
    variant?: ButtonVariant;

    /** Figma "Size" property — L=56, M=48, S=40, XS=32 */
    size?: ButtonSize;

    /** Figma "Content" property */
    content?: ButtonContent;

    /** Convenience alias for state="disabled" */
    disabled?: boolean;

    /** Convenience alias for state="loading" */
    loading?: boolean;

    /** Stretch to fill parent width */
    fullWidth?: boolean;

    /** Optional icon element(s) rendered in icon slots */
    iconLeft?: React.ReactNode;
    iconRight?: React.ReactNode;
}

// ─────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────

/** Returns the spinner / label foreground color per variant */
function getForegroundColor(variant: ButtonVariant): string {
    switch (variant) {
        case 'primary':
            return tokens.colors.white;
        case 'secondary':
        case 'tertiary':
            return tokens.colors.primary[600];
        case 'neutralFilled':
            return tokens.colors.white;
        case 'neutralStroke':
            return tokens.colors.gray[700];
        case 'destructive':
            return tokens.colors.white;
        case 'success':
            return tokens.colors.white;
        case 'linkButton':
        case 'textButton':
            return tokens.colors.primary[600];
        default:
            return tokens.colors.white;
    }
}

// ─────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────

const Button = ({
    label,
    onPress,
    variant = 'primary',
    size = 'M',
    content = 'default',
    disabled = false,
    loading = false,
    fullWidth = false,
    iconLeft,
    iconRight,
}: ButtonProps) => {
    const isDisabled = disabled || loading;
    const fgColor = getForegroundColor(variant);

    // ── Container ──────────────────────────
    const containerStyle: ViewStyle[] = [
        styles.base,
        styles[`size_${size}`] as ViewStyle,
        styles[`variant_${variant}`] as ViewStyle,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabledOverlay,
        // Link/text buttons have no fixed height padding
        (variant === 'linkButton' || variant === 'textButton') && styles.inlineContainer,
    ].filter(Boolean) as ViewStyle[];

    // ── Label ──────────────────────────────
    const textStyle: TextStyle[] = [
        styles.label,
        styles[`labelSize_${size}`] as TextStyle,
        { color: fgColor },
        (variant === 'linkButton') && styles.underline,
    ].filter(Boolean) as TextStyle[];

    // ── Icon placeholder (uses a simple colored dot if no icon passed) ──
    const IconPlaceholder = () => (
        <View style={[styles.iconSlot, { backgroundColor: fgColor }]} />
    );

    const LeftIcon = () => iconLeft ? <>{iconLeft}</> : <IconPlaceholder />;
    const RightIcon = () => iconRight ? <>{iconRight}</> : <IconPlaceholder />;

    // ── Content layout ─────────────────────
    const renderContent = () => {
        if (loading) {
            return <ActivityIndicator color={fgColor} size="small" />;
        }

        switch (content) {
            case 'iconOnly':
                return <LeftIcon />;

            case 'iconLeft':
                return (
                    <>
                        <LeftIcon />
                        <Text style={[textStyle, styles.iconGap]}>{label}</Text>
                    </>
                );

            case 'iconRight':
                return (
                    <>
                        <Text style={[textStyle, styles.iconGapRight]}>{label}</Text>
                        <RightIcon />
                    </>
                );

            case 'iconBoth':
                return (
                    <>
                        <LeftIcon />
                        <Text style={[textStyle, styles.iconGap]}>{label}</Text>
                        <View style={styles.iconGapRight}>
                            <RightIcon />
                        </View>
                    </>
                );

            case 'default':
            default:
                return <Text style={textStyle}>{label}</Text>;
        }
    };

    return (
        <TouchableOpacity
            style={containerStyle}
            onPress={onPress}
            disabled={isDisabled}
            activeOpacity={0.75}>
            {renderContent()}
        </TouchableOpacity>
    );
};

// ─────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────

const styles = StyleSheet.create({
    // ── Base ────────────────────────────────
    base: {
        borderRadius: tokens.radii.lg,          // 12px — rounded corners
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        alignSelf: 'flex-start',                // shrink-wrap by default
    },

    inlineContainer: {
        paddingVertical: 0,
        paddingHorizontal: 0,
        borderRadius: 0,
        backgroundColor: 'transparent',
    },

    // ── Sizes (height / padding) ─────────────
    // L  = 56px, M = 48px, S = 40px, XS = 32px
    size_L: {
        height: tokens.spacing[14],             // 56
        paddingHorizontal: tokens.spacing[6],   // 24
    },
    size_M: {
        height: tokens.spacing[12],             // 48
        paddingHorizontal: tokens.spacing[5],   // 20
    },
    size_S: {
        height: tokens.spacing[10],             // 40
        paddingHorizontal: tokens.spacing[4],   // 16
    },
    size_XS: {
        height: tokens.spacing[8],              // 32
        paddingHorizontal: tokens.spacing[3],   // 12
    },

    // ── Variants ────────────────────────────
    variant_primary: {
        backgroundColor: tokens.colors.primary[600], // #F70F79
    },
    variant_secondary: {
        backgroundColor: tokens.colors.primary[100], // #FDE4EF
    },
    variant_tertiary: {
        backgroundColor: tokens.colors.primary[50],  // #FEF1F7
    },
    variant_neutralFilled: {
        backgroundColor: tokens.colors.gray[900],    // #111827
    },
    variant_neutralStroke: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: tokens.colors.gray[300],        // #D1D5DB
    },
    variant_destructive: {
        backgroundColor: tokens.colors.red[600],     // #DC2626
    },
    variant_success: {
        backgroundColor: tokens.colors.green[600],   // #059669
    },
    variant_linkButton: {
        backgroundColor: 'transparent',
    },
    variant_textButton: {
        backgroundColor: 'transparent',
    },

    // ── States ──────────────────────────────
    fullWidth: {
        width: '100%',
        alignSelf: 'auto',
    },
    disabledOverlay: {
        opacity: 0.4,
    },

    // ── Label (base) ────────────────────────
    label: {
        fontFamily: tokens.fonts.semiBold,
    },
    underline: {
        textDecorationLine: 'underline',
    },

    // ── Label sizes ─────────────────────────
    // XS/S  → bodyS (14px), M → bodyM (16px), L → bodyL (18px)
    labelSize_L: {
        fontSize: tokens.fontSizes.bodyL,        // 18
        lineHeight: tokens.lineHeights.bodyL,    // 24
    },
    labelSize_M: {
        fontSize: tokens.fontSizes.bodyM,        // 16
        lineHeight: tokens.lineHeights.bodyM,    // 24
    },
    labelSize_S: {
        fontSize: tokens.fontSizes.bodyS,        // 14
        lineHeight: tokens.lineHeights.bodyS,    // 20
    },
    labelSize_XS: {
        fontSize: tokens.fontSizes.bodyS,        // 14
        lineHeight: tokens.lineHeights.bodyS,    // 20
    },

    // ── Icon helpers ────────────────────────
    iconSlot: {
        width: 16,
        height: 16,
        borderRadius: 4,
    },
    iconGap: {
        marginLeft: tokens.spacing[2],           // 8
    },
    iconGapRight: {
        marginLeft: tokens.spacing[2],           // 8
    },
});

export default Button;