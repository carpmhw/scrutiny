import { Pipe, PipeTransform } from '@angular/core';
import humanizeDuration from 'humanize-duration';
import {UiLanguage} from './localization/language.service';

@Pipe({ name: 'deviceHours' })
export class DeviceHoursPipe implements PipeTransform {
    // 使用原本的計算及單位選擇，只依語系調整顯示文字和分隔符號。
    static format(hoursOfRunTime: number, unit: string, humanizeConfig: object, language: UiLanguage = 'en'): string {
      if (hoursOfRunTime === null) {
        return language === 'zh-TW' ? '未知' : 'Unknown';
      }
      if (unit === 'device_hours') {
          return language === 'zh-TW' ? `${hoursOfRunTime} 小時` : `${hoursOfRunTime} hours`;
      }
      const options = language === 'zh-TW'
          ? {...humanizeConfig, language: 'zh_TW', delimiter: '、', conjunction: ''}
          : humanizeConfig;
      return humanizeDuration(hoursOfRunTime * 60 * 60 * 1000, options);
    }

  // 將語系納入純 pipe 的輸入，讓數值和單位相同時也會重新格式化。
  transform(hoursOfRunTime: number, unit = 'humanize', humanizeConfig: object = {}, language: UiLanguage = 'en'): string {
        return DeviceHoursPipe.format(hoursOfRunTime, unit, humanizeConfig, language)
  }
}
