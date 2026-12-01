export const WIDGET_WIDTH = px(140);
export const WIDGET_HEIGHT = px(66);

const FONT = 'fonts/Inter_18pt-Regular.ttf';

export const SECONDARY_TEXT_PROPS = {
  x: 0,
  y: 0,
  w: WIDGET_WIDTH,
  h: px(22),
  color: 0x808080,
  text_size: px(20),
  align_h: hmUI.align.CENTER_H,
  align_v: hmUI.align.CENTER_V,
  font: FONT,
  text: '',
  char_space: px(2),
  text_style: hmUI.text_style.ELLIPSIS,
  show_level: hmUI.show_level.ONLY_NORMAL,
};

export const PRIMARY_TEXT_PROPS = {
  x: 0,
  y: px(22),
  w: WIDGET_WIDTH,
  h: px(36),
  align_h: hmUI.align.CENTER_H,
  align_v: hmUI.align.CENTER_V,
  text_size: px(28),
  color: 0xffffff,
  font: FONT,
  type: undefined,
  text: undefined,
  show_level: hmUI.show_level.ONLY_NORMAL,
};
