import React, { useEffect, useRef } from 'react';
import {
    Animated,
    StyleSheet,
    View,
    ViewStyle,
} from 'react-native';
import tokens from '../tokens/tokens';

// ─────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────

/**
 * Type — maps to Figma "Type" property
 * linear    → single continuous filled bar
 * segmented → N equal segments, each fully filled or empty
 */
export type ProgressBarType = 'linear' | 'segmented';

/**
 * Size — controls track height
 * sm = 4px | md = 6px | lg = 8px
 */
export type ProgressBarSize = 'sm' | 'md' | 'lg';

/**
 * Color variant
 * primary  → brand pink  (#F70F79)
 * neutral  → dark navy   (#1F2937 / gray.800)
 */
export type ProgressBarColor = 'primary' | 'neutral';

export interface ProgressBarProps {
    /** Current value 0–100 */
    value: number;

    /** Visual type */
    type?: ProgressBarType;

    /** Track height */
    size?: ProgressBarSize;

    /** Fill / segment color */
    color?: ProgressBarColor;

    /** Number of segments (only for type="segmented") */
    segments?: number;

    /** Show a circular thumb at the leading edge (only for type="linear") */
    showIndicator?: boolean;

    /** Animate the fill change */
    animated?: boolean;

    /** Additional container style */
    style?: ViewStyle;
}

// ─────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────

const TRACK_HEIGHT: Record<ProgressBarSize, number> = {
    sm: 4,
    md: 6,
    lg: 8,
};

const INDICATOR_SIZE: Record<ProgressBarSize, number> = {
    sm: 12,
    md: 14,
    lg: 16,
};

const FILL_COLOR: Record<ProgressBarColor, string> = {
    primary: tokens.colors.primary[600],  // #F70F79
    neutral: tokens.colors.gray[800],     // #1F2937
};

const TRACK_COLOR = tokens.colors.gray[200]; // #E5E7EB

// ─────────────────────────────────────────
// LINEAR PROGRESS BAR
// ─────────────────────────────────────────

const LinearBar = ({
    value,
    size = 'md',
    color = 'neutral',
    showIndicator = false,
    animated: withAnimation = true,
}: ProgressBarProps) => {
    const clampedValue = Math.min(100, Math.max(0, value));
    const fillColor    = FILL_COLOR[color];
    const trackHeight  = TRACK_HEIGHT[size];
    const indicatorSz  = INDICATOR_SIZE[size];

    const widthAnim = useRef(new Animated.Value(clampedValue)).current;

    useEffect(() => {
        if (withAnimation) {
            Animated.spring(widthAnim, {
                toValue: clampedValue,
                useNativeDriver: false,
                tension: 60,
                friction: 10,
            }).start();
        } else {
            widthAnim.setValue(clampedValue);
        }
    }, [clampedValue, withAnimation, widthAnim]);

    const fillWidth = widthAnim.interpolate({
        inputRange: [0, 100],
        outputRange: ['0%', '100%'],
    });

    return (
        <View
            style={[
                styles.track,
                {
                    height: trackHeight,
                    borderRadius: trackHeight,
                    backgroundColor: TRACK_COLOR,
                },
                showIndicator && { marginRight: indicatorSz / 2 },
            ]}>
            <Animated.View
                style={[
                    styles.fill,
                    {
                        width: fillWidth,
                        height: trackHeight,
                        borderRadius: trackHeight,
                        backgroundColor: fillColor,
                    },
                ]}>
                {/* Indicator thumb at leading edge */}
                {showIndicator && clampedValue > 0 && (
                    <View
                        style={[
                            styles.indicator,
                            {
                                width: indicatorSz,
                                height: indicatorSz,
                                borderRadius: indicatorSz / 2,
                                backgroundColor: fillColor,
                                right: -(indicatorSz / 2),
                                top: -(indicatorSz - trackHeight) / 2,
                                borderWidth: 2,
                                borderColor: tokens.colors.white,
                            },
                        ]}
                    />
                )}
            </Animated.View>
        </View>
    );
};

// ─────────────────────────────────────────
// SEGMENTED PROGRESS BAR
// ─────────────────────────────────────────

const SegmentedBar = ({
    value,
    size = 'md',
    color = 'neutral',
    segments = 4,
}: ProgressBarProps) => {
    const clampedValue = Math.min(100, Math.max(0, value));
    const fillColor    = FILL_COLOR[color];
    const trackHeight  = TRACK_HEIGHT[size];
    const filledCount  = Math.round((clampedValue / 100) * segments);

    return (
        <View style={styles.segmentedRow}>
            {Array.from({ length: segments }).map((_, i) => {
                const isFilled = i < filledCount;
                return (
                    <View
                        key={i}
                        style={[
                            styles.segment,
                            {
                                height: trackHeight,
                                borderRadius: trackHeight,
                                backgroundColor: isFilled ? fillColor : TRACK_COLOR,
                            },
                        ]}
                    />
                );
            })}
        </View>
    );
};

// ─────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────

const ProgressBar = ({
    type = 'linear',
    style,
    ...rest
}: ProgressBarProps) => {
    return (
        <View style={[styles.container, style]}>
            {type === 'segmented' ? (
                <SegmentedBar {...rest} />
            ) : (
                <LinearBar {...rest} />
            )}
        </View>
    );
};

// ─────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },

    // ── Linear ──────────────────────────────
    track: {
        width: '100%',
        overflow: 'visible',
    },
    fill: {
        position: 'relative',
    },
    indicator: {
        position: 'absolute',
        ...tokens.shadows.sm,
    },

    // ── Segmented ───────────────────────────
    segmentedRow: {
        flexDirection: 'row',
        gap: tokens.spacing[1],   // 4px gap between segments
        width: '100%',
    },
    segment: {
        flex: 1,
    },
});

export default ProgressBar;
