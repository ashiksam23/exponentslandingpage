/// <reference types="vite/client" />

/** Build date (YYYY-MM-DD, UTC). Articles dated after it stay unpublished. Set in vite.config.ts. */
declare const __BUILD_DATE__: string;
/** True on Vercel preview builds (or SHOW_SCHEDULED=1): scheduled articles are shown. */
declare const __SHOW_SCHEDULED__: boolean;
