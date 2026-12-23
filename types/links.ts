import type { LocalizedText } from './product';

export type LinkIconName =
  | 'github'
  | 'youtube'
  | 'twitter'
  | 'linkedin'
  | 'tiktok'
  | 'threads'
  | 'facebook'
  | 'mail'
  | 'briefcase'
  | 'globe'
  | 'message-square';

export type HubLinkCategory = 'social' | 'contact';

export interface HubLinkItem {
  id: string;
  category: HubLinkCategory;
  icon: LinkIconName;
  label: LocalizedText;
  handle: string;
  description: LocalizedText;
  href: string;
  external: boolean;
}
