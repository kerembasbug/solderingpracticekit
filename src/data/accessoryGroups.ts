/** Accessory products grouped by the roundup that ranks them. A product may sit
 *  in more than one group; the first specific group wins for its review page. */
export const ACCESSORY_GROUPS = [
  {
    key: 'solder-wire',
    label: 'Solder Wire',
    href: '/best-solder-wire-for-electronics',
    slugs: [
      'maiyum-63-37-rosin-core-solder-wire',
      'hgmzzq-60-40-rosin-core-solder',
      'kester-44-63-37-solder-wire-1lb',
      'mg-chemicals-4900-sac305-solder-wire',
      'towot-63-37-fine-solder-wire-0-3mm',
      'zshx-lead-free-solder-wire',
    ],
  },
  {
    key: 'flux',
    label: 'Soldering Flux',
    href: '/best-flux-for-soldering',
    slugs: [
      'sra-135-rosin-paste-flux',
      'mg-chemicals-8341-no-clean-flux-paste',
      'mg-chemicals-835-rosin-flux-pen',
      'chip-quik-nc191-tack-flux',
      'quimtech-rma-liquid-flux',
    ],
  },
  {
    key: 'desoldering',
    label: 'Desoldering Tools',
    href: '/best-desoldering-tools',
    slugs: [
      'engineer-ss-03-solder-sucker',
      'hakko-fr301-desoldering-tool',
      'viralloy-solder-sucker',
      'chemtronics-soder-wick-80-3-5',
      'towot-solder-wick-flux-kit',
      'yihua-929d-v-desoldering-iron',
    ],
  },
  {
    key: 'essentials',
    label: 'Soldering Accessories',
    href: '/best-soldering-accessories',
    slugs: [
      'kotto-solder-fume-extractor',
      'viralloy-solder-sucker',
      'towot-solder-wick-flux-kit',
      'kaisiking-helping-hands-magnifier',
      'hgmzzq-60-40-rosin-core-solder',
    ],
  },
] as const;

export type AccessoryGroupKey = (typeof ACCESSORY_GROUPS)[number]['key'];

export function accessoryGroup(key: AccessoryGroupKey) {
  return ACCESSORY_GROUPS.find((g) => g.key === key)!;
}

/** The roundup a product's review page should point back to. */
export function accessoryGroupFor(slug: string) {
  return ACCESSORY_GROUPS.find((g) => (g.slugs as readonly string[]).includes(slug));
}
