import { getTime } from '../adapters/getTime';
import { DataWidget } from './DataWidget';

export class TimeDataWidget {
  constructor({ x, y, timeSensor }) {
    this._timeSensor = timeSensor;

    // Digital time gets a larger footprint than the other editable data slots.
    // Keep the widget centered on its slot while preserving the original Inter font.
    this._widget = new DataWidget({
      x: x - px(15),
      y: y - px(3),
      width: px(170),
      height: px(78),
      secondaryTextSize: px(20),
      secondaryHeight: px(24),
      primaryTextSize: px(38),
      primaryY: px(24),
      primaryHeight: px(52),
    });

    this._update = this._update.bind(this);
    this._bindHandlers();
  }

  _update() {
    const { time, postfix } = getTime(this._timeSensor);

    this._widget.setPrimaryText(time);
    this._widget.setSecondaryText(postfix);
  }

  _bindHandlers() {
    hmUI.createWidget(hmUI.widget.WIDGET_DELEGATE, {
      resume_call: () => {
        if (hmSetting.getScreenType() == hmSetting.screen_type.WATCHFACE) {
          this._timeSensor.addEventListener?.(
            this._timeSensor.event.MINUTEEND,
            this._update,
          );
          this._update();
        }
      },
      pause_call: () => {
        this._timeSensor.removeEventListener?.(
          this._timeSensor.event.MINUTEEND,
          this._update,
        );
      },
    });
  }
}
