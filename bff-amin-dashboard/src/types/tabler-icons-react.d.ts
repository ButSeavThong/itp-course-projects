declare module '@tabler/icons-react' {
  import * as React from 'react';

  export interface IconProps extends React.SVGAttributes<SVGSVGElement> {
    size?: number | string;
    color?: string;
    stroke?: number | string;
    strokeLinecap?: 'butt' | 'round' | 'square';
    strokeLinejoin?: 'bevel' | 'miter' | 'round';
    strokeMiterlimit?: number | string;
    filled?: boolean;
    className?: string;
  }

  // All icon exports
  export const IconAlertCircle: React.FC<IconProps>;
  export const IconAlertTriangle: React.FC<IconProps>;
  export const IconArrowRight: React.FC<IconProps>;
  export const IconStar: React.FC<IconProps>;
  export const IconBell: React.FC<IconProps>;
  export const IconChevronRight: React.FC<IconProps>;
  export const IconChevronLeft: React.FC<IconProps>;
  export const IconChevronsDown: React.FC<IconProps>;
  export const IconCreditCard: React.FC<IconProps>;
  export const IconLogout: React.FC<IconProps>;
  export const IconUserCircle: React.FC<IconProps>;
  export const IconHome: React.FC<IconProps>;
  export const IconSettings: React.FC<IconProps>;
  export const IconMenu: React.FC<IconProps>;
  export const IconX: React.FC<IconProps>;
  export const IconSearch: React.FC<IconProps>;
  export const IconCheck: React.FC<IconProps>;
  export const IconTrendingDown: React.FC<IconProps>;
  export const IconTrendingUp: React.FC<IconProps>;
  export const IconPlus: React.FC<IconProps>;
  export const IconFolder: React.FC<IconProps>;
  export const IconShare: React.FC<IconProps>;
  export const IconDots: React.FC<IconProps>;
  export const IconTrash: React.FC<IconProps>;
  export const IconEdit: React.FC<IconProps>;
  export const IconDotsVertical: React.FC<IconProps>;
  export const IconGripVertical: React.FC<IconProps>;
  export const IconUpload: React.FC<IconProps>;
  export const IconCircleCheck: React.FC<IconProps>;
  export const IconSparkles: React.FC<IconProps>;
  export const IconSlash: React.FC<IconProps>;
  export const IconCommand: React.FC<IconProps>;
  export const IconFile: React.FC<IconProps>;
  export const IconFileText: React.FC<IconProps>;
  export const IconHelpCircle: React.FC<IconProps>;
  export const IconPhoto: React.FC<IconProps>;
  export const IconDeviceLaptop: React.FC<IconProps>;
  export const IconLayoutDashboard: React.FC<IconProps>;
  export const IconLoader2: React.FC<IconProps>;
  export const IconLogin: React.FC<IconProps>;
  export const IconShoppingBag: React.FC<IconProps>;
  export const IconMoon: React.FC<IconProps>;
  export const IconPizza: React.FC<IconProps>;
  export const IconSun: React.FC<IconProps>;
  export const IconBrandTwitter: React.FC<IconProps>;
  export const IconUser: React.FC<IconProps>;
  export const IconUserEdit: React.FC<IconProps>;
  export const IconUserX: React.FC<IconProps>;
  export const IconLayoutKanban: React.FC<IconProps>;
  export const IconBrandGithub: React.FC<IconProps>;
  export const IconUsers: React.FC<IconProps>;
  export const IconCrown: React.FC<IconProps>;
  export const IconBox: React.FC<IconProps>;
  export const IconBrightness: React.FC<IconProps>;
}
