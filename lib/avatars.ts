/**
 * Avatar utilities for generating placeholder images
 * Uses UI Avatars API for consistent avatar generation
 */

interface AvatarOptions {
  name: string;
  size?: number;
  background?: string;
  color?: string;
  bold?: boolean;
  rounded?: boolean;
}

export const generateAvatar = ({
  name,
  size = 200,
  background = '137fec',
  color = 'fff',
  bold = true,
  rounded = true,
}: AvatarOptions): string => {
  const params = new URLSearchParams({
    name: name,
    size: size.toString(),
    background: background.replace('#', ''),
    color: color.replace('#', ''),
    bold: bold ? 'true' : 'false',
    rounded: rounded ? 'true' : 'false',
  });

  return `https://ui-avatars.com/api/?${params.toString()}`;
};

// Predefined avatars for demo users
export const DEMO_AVATARS = {
  admin: generateAvatar({ name: 'Admin User', background: '137fec' }),
  consultant: generateAvatar({ name: 'Consultant', background: '10b981' }),
  student: generateAvatar({ name: 'Student', background: 'f59e0b' }),
  teacher: generateAvatar({ name: 'Teacher', background: '8b5cf6' }),
};

// Vietnamese names for realistic avatars
export const VIETNAMESE_NAMES = [
  'Nguyễn Văn A',
  'Trần Thị B',
  'Lê Văn C',
  'Phạm Thị D',
  'Hoàng Văn E',
  'Vũ Thị F',
  'Đặng Văn G',
  'Ngô Thị H',
];

export const getVietNameAvatar = (index: number): string => {
  const name = VIETNAMESE_NAMES[index % VIETNAMESE_NAMES.length];
  const colors = ['137fec', '10b981', 'f59e0b', 'ef4444', '8b5cf6', '06b6d4'];
  const bg = colors[index % colors.length];

  return generateAvatar({ name, background: bg });
};
