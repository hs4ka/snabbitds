import React, {
    createContext,
    useCallback,
    useContext,
    useRef,
    useState,
} from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Platform,
} from 'react-native';
import tokens from '../tokens/tokens';

// ─────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastConfig {
    /** Message to display */
    message: string;
    /** Visual style — maps to Figma variants */
    type?: ToastType;
    /** Auto-dismiss duration in ms (default: 3000) */
    duration?: number;
}

interface ToastItem extends Required<ToastConfig> {
    id: string;
}

interface ToastContextValue {
    showToast: (config: ToastConfig) => void;
}

// ─────────────────────────────────────────
// CONTEXT
// ─────────────────────────────────────────

const ToastContext = createContext<ToastContextValue>({
    showToast: () => {},
});

export const useToast = () => useContext(ToastContext);

// ─────────────────────────────────────────
// DESIGN TOKENS PER TYPE
// ─────────────────────────────────────────

const typeTokens: Record<
    ToastType,
    { bg: string; border: string; textColor: string; badgeBg: string }
> = {
    success: {
        bg:        tokens.colors.green[50],    // #ECFDF5
        border:    tokens.colors.green[200],   // #A7F3D0
        textColor: tokens.colors.green[700],   // #047857
        badgeBg:   tokens.colors.green[600],   // #059669
    },
    error: {
        bg:        tokens.colors.red[50],      // #FEF2F2
        border:    tokens.colors.red[200],     // #FECACA
        textColor: tokens.colors.red[700],     // #B91C1C
        badgeBg:   tokens.colors.red[500],     // #EF4444
    },
    info: {
        bg:        tokens.colors.blue[50],     // #EFF6FF
        border:    tokens.colors.blue[200],    // #BFDBFE
        textColor: tokens.colors.blue[700],    // #1D4ED8
        badgeBg:   tokens.colors.blue[600],    // #2563EB
    },
    warning: {
        bg:        tokens.colors.yellow[50],   // #FFFBEB
        border:    tokens.colors.yellow[200],  // #FDE68A
        textColor: tokens.colors.yellow[700],  // #B45309
        badgeBg:   tokens.colors.yellow[500],  // #F59E0B
    },
};

// ─────────────────────────────────────────
// ICON BADGES
// ─────────────────────────────────────────

const CheckBadge = ({ bg }: { bg: string }) => (
    <View style={[iconStyles.badge, { backgroundColor: bg }]}>
        <View style={iconStyles.checkL} />
        <View style={iconStyles.checkR} />
    </View>
);

const CrossBadge = ({ bg }: { bg: string }) => (
    <View style={[iconStyles.badge, { backgroundColor: bg }]}>
        <View style={[iconStyles.crossBar, { transform: [{ rotate: '45deg' }] }]} />
        <View style={[iconStyles.crossBar, { transform: [{ rotate: '-45deg' }] }]} />
    </View>
);

const InfoBadge = ({ bg }: { bg: string }) => (
    <View style={[iconStyles.badge, { backgroundColor: bg }]}>
        <Text style={iconStyles.infoText}>i</Text>
    </View>
);

const WarnBadge = ({ bg }: { bg: string }) => (
    <View style={[iconStyles.badge, { backgroundColor: bg }]}>
        <Text style={iconStyles.infoText}>!</Text>
    </View>
);

function BadgeForType({ type, bg }: { type: ToastType; bg: string }) {
    switch (type) {
        case 'success': return <CheckBadge bg={bg} />;
        case 'error':   return <CrossBadge bg={bg} />;
        case 'info':    return <InfoBadge bg={bg} />;
        case 'warning': return <WarnBadge bg={bg} />;
    }
}

// ─────────────────────────────────────────
// SINGLE TOAST ITEM
// ─────────────────────────────────────────

interface ToastItemProps {
    item: ToastItem;
    onDismiss: (id: string) => void;
}

const ToastItemView = ({ item, onDismiss }: ToastItemProps) => {
    const t = typeTokens[item.type];
    const translateY = useRef(new Animated.Value(-20)).current;
    const opacity    = useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        // Slide-in
        Animated.parallel([
            Animated.spring(translateY, {
                toValue: 0,
                useNativeDriver: true,
                tension: 80,
                friction: 10,
            }),
            Animated.timing(opacity, {
                toValue: 1,
                duration: 220,
                useNativeDriver: true,
            }),
        ]).start();

        // Auto-dismiss
        const timer = setTimeout(() => dismiss(), item.duration);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const dismiss = () => {
        Animated.parallel([
            Animated.timing(translateY, {
                toValue: -16,
                duration: 200,
                useNativeDriver: true,
            }),
            Animated.timing(opacity, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start(() => onDismiss(item.id));
    };

    return (
        <Animated.View
            style={[
                styles.toast,
                {
                    backgroundColor: t.bg,
                    borderColor: t.border,
                    opacity,
                    transform: [{ translateY }],
                },
            ]}>
            <BadgeForType type={item.type} bg={t.badgeBg} />

            <Text
                style={[styles.message, { color: t.textColor }]}
                numberOfLines={2}>
                {item.message}
            </Text>

            {/* Tap anywhere on toast to dismiss */}
            <TouchableOpacity
                onPress={dismiss}
                style={StyleSheet.absoluteFill}
                activeOpacity={1}
            />
        </Animated.View>
    );
};

// ─────────────────────────────────────────
// PROVIDER
// ─────────────────────────────────────────

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const counter = useRef(0);

    const showToast = useCallback((config: ToastConfig) => {
        const id = String(++counter.current);
        const item: ToastItem = {
            id,
            message:  config.message,
            type:     config.type     ?? 'success',
            duration: config.duration ?? 3000,
        };
        setToasts(prev => [...prev, item]);
    }, []);

    const dismissToast = useCallback((id: string) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}

            {/* Toast overlay — sits on top of everything */}
            <View style={styles.container} pointerEvents="box-none">
                {toasts.map(item => (
                    <ToastItemView
                        key={item.id}
                        item={item}
                        onDismiss={dismissToast}
                    />
                ))}
            </View>
        </ToastContext.Provider>
    );
};

// ─────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────

const styles = StyleSheet.create({
    // Overlay stack (top of screen)
    container: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? 60 : 40,
        left: tokens.spacing[4],
        right: tokens.spacing[4],
        gap: tokens.spacing[2],
        zIndex: 9999,
    },

    // Individual toast card
    toast: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: tokens.spacing[3],    // 12
        paddingHorizontal: tokens.spacing[4],  // 16
        borderRadius: tokens.radii.lg,         // 12
        borderWidth: 1,
        gap: tokens.spacing[3],                // 12
        ...tokens.shadows.md,
    },

    message: {
        flex: 1,
        fontFamily: tokens.fonts.semiBold,
        fontSize: tokens.fontSizes.bodyS,      // 14
        lineHeight: tokens.lineHeights.bodyS,  // 20
    },
});

// ─────────────────────────────────────────
// ICON BADGE STYLES
// ─────────────────────────────────────────

const iconStyles = StyleSheet.create({
    badge: {
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },

    // ✓ checkmark (two bars forming an L-shape rotated)
    checkL: {
        position: 'absolute',
        width: 2,
        height: 6,
        backgroundColor: tokens.colors.white,
        borderRadius: 1,
        bottom: 6,
        left: 8,
        transform: [{ rotate: '45deg' }],
    },
    checkR: {
        position: 'absolute',
        width: 2,
        height: 10,
        backgroundColor: tokens.colors.white,
        borderRadius: 1,
        bottom: 5,
        right: 6,
        transform: [{ rotate: '-45deg' }],
    },

    // ✕ cross
    crossBar: {
        position: 'absolute',
        width: 11,
        height: 2,
        backgroundColor: tokens.colors.white,
        borderRadius: 1,
    },

    // i / ! text
    infoText: {
        color: tokens.colors.white,
        fontFamily: tokens.fonts.bold,
        fontSize: 13,
        lineHeight: 14,
    },
});
