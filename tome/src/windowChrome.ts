// Safari shares the platform string but renders Tome without native window controls.
export const macWindow = '__TAURI_INTERNALS__' in window && navigator.userAgent.includes('Macintosh');
export const titlebarDragRegion = macWindow ? '' : undefined;
