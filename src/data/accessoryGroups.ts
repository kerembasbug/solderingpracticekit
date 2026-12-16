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
      'yihua-948d-i-desoldering-station',
      'viralloy-solder-sucker',
      'chemtronics-soder-wick-80-3-5',
      'towot-solder-wick-flux-kit',
      'yihua-929d-v-desoldering-iron',
    ],
  },
  {
    key: 'fume-extractors',
    label: 'Fume Extractors',
    href: '/best-solder-fume-extractors',
    slugs: [
      'kotto-solder-fume-extractor',
      'yihua-948dq-i-fume-extractor',
      'hakko-fa400-smoke-absorber',
      'weller-wsa350-smoke-absorber',
      'kqz-b1-fume-extractor',
      'fumeclear-fc-2001a-fume-extractor',
    ],
  },
  {
    key: 'holders',
    label: 'Helping Hands & PCB Holders',
    href: '/best-helping-hands-for-soldering',
    slugs: [
      'kaisiking-helping-hands-magnifier',
      'kotto-four-arm-helping-hands',
      'neiko-01902-helping-hand',
      'noevsbig-dual-clamp-helping-hands',
      'noah-rotating-pcb-holder',
      'stickvise-pcb-vise',
      'hakko-omnivise-pcb-holder',
    ],
  },
  {
    key: 'magnifiers',
    label: 'Microscopes & Magnifiers',
    href: '/best-soldering-microscopes-and-magnifiers',
    slugs: [
      'tomlov-dm9-digital-microscope',
      'andonstar-ad246s-m-hdmi-microscope',
      'amscope-se400x-stereo-microscope',
      'yoctosun-head-magnifier',
      'brightech-lightview-pro-magnifying-lamp',
      'plugable-usb-digital-microscope',
    ],
  },
  {
    key: 'mats-esd',
    label: 'Soldering Mats & ESD',
    href: '/best-soldering-mats-and-esd-protection',
    slugs: [
      'kaisi-s-130-silicone-soldering-mat',
      'strebito-large-silicone-soldering-mat',
      'ifixit-portable-anti-static-mat',
      'lutico-esd-mat-17x25',
      'arctic-eagle-anti-static-wrist-strap',
      'ifixit-anti-static-wrist-strap',
    ],
  },
  {
    key: 'tip-care',
    label: 'Tips & Tip Care',
    href: '/best-soldering-iron-tips-and-tip-cleaners',
    slugs: [
      'hakko-599b-02-tip-cleaner',
      'thermaltronics-tmt-tc-2-tip-tinner',
      'yihua-d-2-soldering-iron-holder',
      'yihua-x-4-soldering-iron-holder',
      'weller-etset-5-tip-set',
      'hakko-t18-chisel-tip-pack',
      'hanglife-900m-soldering-tips-12-pack',
      'luminzenlux-ts100-b2-soldering-tip',
    ],
  },
  {
    key: 'wire-strippers',
    label: 'Wire Strippers',
    href: '/best-wire-strippers-for-electronics',
    slugs: [
      'klein-11057-fine-wire-stripper',
      'engineer-pa-14-precision-wire-stripper',
      'dowell-22-30-awg-wire-stripper',
      'klein-11046-wire-stripper',
      'irwin-vise-grip-self-adjusting-wire-stripper',
      'wgge-wg-015-wire-stripper',
      'klein-11061-self-adjusting-wire-stripper',
    ],
  },
  {
    key: 'cutters-tweezers',
    label: 'Flush Cutters & Tweezers',
    href: '/best-flush-cutters-and-tweezers',
    slugs: [
      'klein-d275-5-flush-cutter',
      'knipex-78-61-125-super-knips',
      'hakko-chp-170-micro-cutter-2-pack',
      'kata-micro-flush-cutters-2-pack',
      'ifixit-precision-tweezers-set',
      'kaverme-precision-tweezers-3-pack',
      'xool-esd-tweezers-set-10-piece',
    ],
  },
  {
    key: 'hot-air',
    label: 'Hot Air Rework Stations',
    href: '/best-hot-air-rework-stations',
    slugs: [
      'yihua-959d-hot-air-rework-station',
      'atten-st-862d-hot-air-rework-station',
      'yihua-862bd-plus-2-in-1-rework-station',
      'wep-882d-hot-air-rework-soldering-station',
      'yihua-8786d-i-2-in-1-rework-station',
      'yihua-995d-plus-2-in-1-rework-station',
      'wep-858d-hot-air-rework-station',
    ],
  },
  {
    key: 'paste-plates',
    label: 'Solder Paste & Hot Plates',
    href: '/best-solder-paste-and-hot-plates',
    slugs: [
      'chip-quik-smdltlfpt4-low-temp-solder-paste',
      'chip-quik-nc191ax35-leaded-solder-paste',
      'mg-chemicals-4900p-sac305-solder-paste',
      'wonderway-sn42-bi58-solder-paste-30g',
      'wep-946d-iv-pcb-hot-plate',
      'alientek-hp15-usb-c-hot-plate',
      'soiiw-946c-200mm-hot-plate',
    ],
  },
  {
    key: 'parts-boards',
    label: 'Component Kits & Perfboards',
    href: '/best-electronic-component-kits',
    slugs: [
      'bojack-630-pcs-1-percent-resistor-kit',
      'electrocookie-solderable-breadboard-pcb',
      'mogaopi-1390-pcs-electronic-component-kit',
      'bojack-630-pcs-electrolytic-capacitor-kit',
      'elegoo-32-pcs-pcb-prototype-board-kit',
      'bojack-600-pcs-ceramic-capacitor-kit',
      'smraza-104-pcs-pcb-board-kit',
    ],
  },
  {
    key: 'arduino-kits',
    label: 'Arduino Starter Kits',
    href: '/best-arduino-starter-kits',
    slugs: [
      'elegoo-uno-r3-most-complete-starter-kit',
      'arduino-official-starter-kit-k000007',
      'elegoo-uno-r4-wifi-super-starter-kit',
      'elegoo-uno-r3-super-starter-kit',
      'sunfounder-3-in-1-ultimate-starter-kit',
      'elegoo-smart-robot-car-kit-v4',
      'elegoo-uno-r3-basic-starter-kit',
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
