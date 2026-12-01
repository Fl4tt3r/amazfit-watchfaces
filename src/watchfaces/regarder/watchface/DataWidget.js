import {
  PRIMARY_TEXT_PROPS,
  SECONDARY_TEXT_PROPS,
  WIDGET_HEIGHT,
  WIDGET_WIDTH,
} from './DataWidget.layout';

export class DataWidget {
  constructor({
    x,
    y,
    primaryDataType,
    primaryDataUnits = false,
    primaryPadding,
    width = WIDGET_WIDTH,
    height = WIDGET_HEIGHT,
    primaryTextSize,
    secondaryTextSize,
    primaryY,
    primaryHeight,
    secondaryHeight,
  }) {
    this._group = hmUI.createWidget(hmUI.widget.GROUP, {
      x,
      y,
      w: width,
      h: height,
    });

    this._secondaryText = this._group.createWidget(
      hmUI.widget.TEXT,
      {
        ...SECONDARY_TEXT_PROPS,
        w: width,
        h: secondaryHeight ?? SECONDARY_TEXT_PROPS.h,
        text_size: secondaryTextSize ?? SECONDARY_TEXT_PROPS.text_size,
      },
    );

    if (primaryDataType) {
      this._primaryText = this._group.createWidget(hmUI.widget.TEXT_FONT, {
        ...PRIMARY_TEXT_PROPS,
        w: width,
        h: primaryHeight ?? PRIMARY_TEXT_PROPS.h,
        y: primaryY ?? PRIMARY_TEXT_PROPS.y,
        text_size: primaryTextSize ?? PRIMARY_TEXT_PROPS.text_size,
        type: primaryDataType,
        unit_type: primaryDataUnits ? 1 : 0,
        padding: primaryPadding,
      });
    } else {
      this._primaryText = this._group.createWidget(hmUI.widget.TEXT, {
        ...PRIMARY_TEXT_PROPS,
        w: width,
        h: primaryHeight ?? PRIMARY_TEXT_PROPS.h,
        y: primaryY ?? PRIMARY_TEXT_PROPS.y,
        text_size: primaryTextSize ?? PRIMARY_TEXT_PROPS.text_size,
        text: '',
      });
    }
  }

  setSecondaryText(text) {
    this._secondaryText.setProperty(
      hmUI.prop.TEXT,
      text.toString().toUpperCase(),
    );
  }

  setPrimaryText(text) {
    this._primaryText.setProperty(hmUI.prop.TEXT, text.toString());
  }
}
