import { DynamicColorIOS, Platform, PlatformColor, type OpaqueColorValue } from 'react-native';
import { BOKEH_DARK_SURFACE, BOKEH_LIGHT_SURFACE } from '@boardsesh/frosted-bokeh';
import {
  blendOpaque,
  brandColors,
  brandColorsDark,
  materialSurfaceContainers,
  materialSurfaces,
  materialTonalContainers,
  withAlpha,
  type BrandColors,
  type MaterialSurfaceContainers,
  type MaterialSurfaces,
} from '@boardsesh/velvet-tokens';
import type { UiVariant } from './resolve-ui-variant';

/**
 * iOS semantic system colors via PlatformColor.
 * These automatically adapt to light/dark mode and accessibility settings.
 *
 * This map is only populated on iOS. On Android, the ThemeProvider resolves
 * colors from `androidFallbackColors` instead. All color access should go
 * through `useTheme().systemColors` — never consume this directly.
 */
/**
 * The iOS accent's four appearances. Light/dark are the brand `tint` per scheme;
 * the Increase Contrast pair is the same hue moved just far enough from the ground
 * to clear 7:1 (HIG Contrast): #0B7F60 is 7.03:1 on #F2F2F7 (7.84:1 on white),
 * #7CF5CF is 7.01:1 on #2C2C2E (8.56:1 on #1C1C1E).
 */
export const brandAccentDynamic = {
  light: brandColors.tint,
  dark: brandColorsDark.tint,
  highContrastLight: '#0B7F60',
  highContrastDark: '#7CF5CF',
} as const;

export const iosSystemColors: Record<string, OpaqueColorValue> | null =
  Platform.OS === 'ios'
    ? {
        background: PlatformColor('systemBackground'),
        secondaryBackground: PlatformColor('secondarySystemBackground'),
        tertiaryBackground: PlatformColor('tertiarySystemBackground'),
        groupedBackground: PlatformColor('systemGroupedBackground'),
        // The card that sits on `groupedBackground` (white in light, #1C1C1E in
        // dark): what a SwiftUI Form draws its rows on. `secondaryBackground` is
        // the opposite pairing (grey on white) and reads inverted on a settings page.
        secondaryGroupedBackground: PlatformColor('secondarySystemGroupedBackground'),
        // A block inside that card (a warning, a summary): #F2F2F7 in light,
        // #2C2C2E in dark. `tertiaryBackground` is white in light, the same as
        // the card, so a block drawn in it vanishes.
        tertiaryGroupedBackground: PlatformColor('tertiarySystemGroupedBackground'),
        // Raised tile on top of a secondary/fill surface (e.g. the selected
        // segmented-control pill). tertiarySystemBackground sits a clear step
        // above secondary in both light and dark.
        elevatedSurface: PlatformColor('tertiarySystemBackground'),
        label: PlatformColor('label'),
        secondaryLabel: PlatformColor('secondaryLabel'),
        tertiaryLabel: PlatformColor('tertiaryLabel'),
        separator: PlatformColor('separator'),
        fill: PlatformColor('systemFill'),
        // Error / destructive foreground. systemRed adapts to dark mode AND to
        // Increase Contrast, which a static hex cannot (HIG Color: "use system
        // colors… they automatically adapt to accessibility settings").
        error: PlatformColor('systemRed'),
        // Large-shape fill (cards, section grounds); `fill` is for small controls.
        tertiaryFill: PlatformColor('tertiarySystemFill'),
        // Interactive accent: the brand violet, the same tint the @expo/ui
        // controls use (HIG Color: one tint for every interactive element).
        // DynamicColorIOS so it still follows dark mode AND Increase Contrast,
        // as Apple's link colour did.
        accent: DynamicColorIOS(brandAccentDynamic) as OpaqueColorValue,
      }
    : null;

/**
 * The canonical Velvet Send brand palette, surface anchors, and colour helpers now
 * live in `@boardsesh/velvet-tokens` (shared with the web app). Re-exported here so
 * every existing `@/theme/colors` import path keeps working. That includes the M3
 * container ladder and tonal containers. Platform-specific resolution (Android
 * fallbacks, the floating bar, Paper elevation levels, the Play-Drawer tint) stays
 * below and computes on top of these anchors.
 */
export {
  blendOpaque,
  brandColors,
  brandColorsDark,
  materialSurfaceContainers,
  materialSurfaces,
  materialTonalContainers,
  withAlpha,
};
export type { BrandColors, MaterialSurfaceContainers, MaterialSurfaces };

/**
 * Android-only fallback hex values for system colors, keyed by color scheme.
 * Used by the ThemeProvider to resolve the { light, dark } pairs on Android.
 */
export const androidFallbackColors = {
  light: {
    background: '#F4F6F7',
    secondaryBackground: '#FFFFFF',
    tertiaryBackground: '#FFFFFF',
    groupedBackground: '#F4F6F7',
    elevatedSurface: '#FFFFFF',
    label: '#18181B',
    secondaryLabel: '#5F6368',
    tertiaryLabel: '#6B7075',
    separator: 'rgba(0, 0, 0, 0.12)',
    fill: 'rgba(46, 230, 168, 0.12)',
    accent: '#0E9F7A',
  },
  dark: {
    background: '#121216',
    secondaryBackground: '#1B1B20',
    tertiaryBackground: '#202027',
    groupedBackground: '#121216',
    elevatedSurface: '#202027',
    label: '#F4F4F5',
    secondaryLabel: '#A1A1AA',
    tertiaryLabel: '#8A8A8E',
    separator: 'rgba(255, 255, 255, 0.10)',
    fill: 'rgba(46, 230, 168, 0.12)',
    accent: '#2EE6A8',
  },
} as const;

/**
 * `tertiaryFill` off iOS: the `fill` at roughly half its strength, so a large card
 * ground reads quieter than a small control's fill (the same step iOS takes from
 * systemFill to tertiarySystemFill). Keyed by variant because the two grounds
 * differ: Material's Graphite ladder is pure grey, so its fill is neutral white or
 * black; Liquid Glass off iOS still sits on the violet `androidFallbackColors`
 * ladder, so it keeps the violet wash.
 */
export const tertiaryFillFallback = {
  material: {
    light: 'rgba(0, 0, 0, 0.04)',
    dark: 'rgba(255, 255, 255, 0.05)',
  },
  liquidGlass: {
    light: 'rgba(46, 230, 168, 0.06)',
    dark: 'rgba(46, 230, 168, 0.07)',
  },
} as const satisfies Record<UiVariant, Record<'light' | 'dark', string>>;

/**
 * Android / Material `tertiaryGroupedBackground`: a block inside a grouped card.
 *
 * Their card is `secondaryBackground`, which is white in light, the same as
 * their `tertiaryBackground`, so the block takes the grouped page tone there
 * (as iOS does: #F2F2F7 on a white card). In dark the card is already a step up
 * from the page, so the block goes a step further up, to `tertiaryBackground`.
 */
export function tertiaryGroupedBackgroundFallback(
  surfaces: { groupedBackground: string; tertiaryBackground: string },
  colorScheme: 'light' | 'dark',
): string {
  return colorScheme === 'dark' ? surfaces.tertiaryBackground : surfaces.groupedBackground;
}

export type SystemColorKey = keyof typeof androidFallbackColors.light;
export type AndroidFallbackColors = typeof androidFallbackColors;

/**
 * Translucent tint composited over the Play Drawer's frosted material so its
 * full-screen "now playing" takeover reads as a denser, more opaque surface than
 * the lighter glass the other sheets use — board art behind it is muted, not
 * crisp. Kept translucent so the material still reads as frosted glass, just
 * heavier. Scheme-keyed so the drawer stays light in light mode and dark in dark
 * mode; only the opacity of the material changes.
 *
 * Keyed by variant first: Material's dark tint is the Graphite page (#0E0E0E), so
 * the drawer ground stays neutral; Liquid Glass keeps its violet near-black.
 */
export const playDrawerMaterialTint = {
  material: {
    light: 'rgba(255, 255, 255, 0.6)',
    dark: 'rgba(14, 14, 14, 0.55)',
  },
  liquidGlass: {
    light: 'rgba(255, 255, 255, 0.6)',
    dark: 'rgba(15, 11, 22, 0.55)',
  },
} as const satisfies Record<UiVariant, Record<'light' | 'dark', string>>;

/**
 * The Material floating accessory bar (MiniPlayer card, climb capsule, rest
 * timer). It floats over cards, so in dark it takes the top container step:
 * the `base` step (#1A1A1A) sat darker than the #1E1E1E feed cards beneath it
 * (1.04:1) and read as a hole in the card (QA verdict 166). #2E2E2E is 1.23:1
 * on a card and 1.42:1 on the page, and `AccessoryBarSurface` adds a hairline
 * edge. Light keeps `base`, which already sits darker than the white cards.
 */
export const materialFloatingBarSurface = {
  light: materialSurfaceContainers.light.base,
  dark: materialSurfaceContainers.dark.highest,
} as const;

/**
 * Paper elevation-level tones (level1–5) for the MD3 theme — the SAME table as the
 * named containers, so Paper's own elevated components (Surface/Menu/FAB/Card/
 * Dialog/Appbar) tier identically to our app surfaces instead of collapsing to
 * one `elevatedSurface` colour.
 */
export function materialElevationLevels(scheme: 'light' | 'dark'): {
  level1: string;
  level2: string;
  level3: string;
  level4: string;
  level5: string;
} {
  const containers = materialSurfaceContainers[scheme];
  return {
    level1: containers.low,
    level2: containers.base,
    level3: containers.high,
    level4: containers.level4,
    level5: containers.highest,
  };
}

/**
 * The lit wall button's glow surfaces (#7000, look F1b): the pill the climb's
 * hold colours glow on, the label over them, and a plain 1 pt hairline border.
 * Dark: a near-black with an 8% frost, white label, white border at 20%. Light:
 * a pale violet the blobs multiply into, dark label, black border at 12%.
 * `wall-glow.ts` keeps the label at 4.5:1 over either.
 */
export const wallGlowSurfaces = {
  dark: { ...BOKEH_DARK_SURFACE, label: '#FFFFFF', border: 'rgba(255, 255, 255, 0.2)' },
  light: { ...BOKEH_LIGHT_SURFACE, label: '#16111F', border: 'rgba(0, 0, 0, 0.12)' },
} as const;
