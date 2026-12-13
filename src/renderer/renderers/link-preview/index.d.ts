/**
 * Link preview (bookmark) block renderer with 7 templates support.
 * Mirrors the editor plugin: horizontal, compact, large-top, minimal, twitter, notion, split.
 *
 * @param {string} classPrefix
 * @param {Record<string, import('@shelamkoff/rector-model/shared/localeTypes.js').LocaleValue>} _locale
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').BlockRendererDefinition<import('@shelamkoff/rector-model/shared/blockDataTypes.js').LinkPreviewBlock>}
 */
export function createLinkPreviewRenderer(classPrefix: string, _locale: Record<string, import("@shelamkoff/rector-model/shared/localeTypes.js").LocaleValue>): import("@shelamkoff/rector-model/renderer/runtimeTypes.js").BlockRendererDefinition<import("@shelamkoff/rector-model/shared/blockDataTypes.js").LinkPreviewBlock>;
