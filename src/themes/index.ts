import { Colors } from './colors';
import { Space } from './space';
import { Radius } from './radius';
import { Fontsize } from './fontsize';
import { Fonts } from './fonts';

export const theme = {
  colors: Colors,
  sizes: Fontsize,
  spacing: Space,
  radius: Radius,
  fonts: Fonts,
};

export type Theme = typeof theme;
