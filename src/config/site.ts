export interface SocialLinkItem {
  label: 'GitHub' | 'LinkedIn' | 'Instagram';
  url: string | null;
}

export interface SiteConfig {
  ownerName: string;
  brandPrefix: string;
  brandAccent: string;
  brandSuffix: string;
  roleLine: string;
  email: string;
  location: string;
  socials: SocialLinkItem[];
}

/**
 * Central site configuration.
 * Direct inquiry emails are handled server-side via POST /api/contact.
 */
export const SITE_CONFIG: SiteConfig = {
  ownerName: 'Madasamy',
  brandPrefix: '<Madasamy',
  brandAccent: '.dev',
  brandSuffix: '/>',
  roleLine: 'COMPUTER SCIENCE STUDENT · ASPIRING FULL-STACK DEVELOPER',
  email: 'madasamymadhan222@gmail.com',
  location: 'Chennai, Tamil Nadu, India',
  socials: [
    { label: 'GitHub', url: 'https://github.com/MADASAMY026' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/madasamy-s-399b72356' },
    { label: 'Instagram', url: 'https://www.instagram.com/_.madhan._026/' },
  ],
};
