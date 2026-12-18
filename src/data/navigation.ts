export interface NavItem {
  label: string;
  href: string;
  route?: 'home' | 'projects';
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '#services', route: 'home' },
  { label: 'Work', href: '#work', route: 'home' },
  { label: 'Projects', href: '#/projects', route: 'projects' },
  { label: 'Reviews', href: '#reviews', route: 'home' },
  { label: 'Areas', href: '#areas', route: 'home' },
  { label: 'About', href: '#about', route: 'home' },
  { label: 'Contact', href: '#contact', route: 'home' },
];
