/** Hub page copy (/industries, /solutions). Validated in content/index.ts. */
import type { HubContent, HubPageKey, Widen } from '../types';
import industriesHub from './industries/index.json';
import solutionsHub from './solutions/index.json';

const HUB_JSON = {
  industries: industriesHub,
  solutions: solutionsHub,
} satisfies Record<HubPageKey, Widen<HubContent>>;

export const HUBS = HUB_JSON as Record<HubPageKey, HubContent>;
