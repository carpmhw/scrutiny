import {formatDate, registerLocaleData} from '@angular/common';
import zhHant from '@angular/common/locales/zh-Hant';
import {Pipe, PipeTransform} from '@angular/core';
import {UiLanguage} from './language.service';

registerLocaleData(zhHant, 'zh-TW');

// 使用既有的當地時區；只讓日期順序、月份名稱和時間精度依顯示位置改變。
export function formatUiDate(value: string | number | Date, language: UiLanguage, withSeconds = false): string {
    const format = language === 'zh-TW'
        ? (withSeconds ? 'y年M月d日 HH:mm:ss' : 'y年M月d日 HH:mm')
        : (withSeconds ? 'MMM dd, yyyy HH:mm:ss' : 'MMMM dd, yyyy - HH:mm');
    return formatDate(value, format, language);
}

// ApexCharts 只在指標移動時產生提示內容；同時提供兩種日期，讓已開啟的提示也跟著文件語言更新。
export function formatChartTooltipDate(value: string | number, withSeconds = false): string {
    return `<span class="scrutiny-chart-date" lang="en">${formatUiDate(value, 'en', withSeconds)}</span>` +
        `<span class="scrutiny-chart-date" lang="zh-TW">${formatUiDate(value, 'zh-TW', withSeconds)}</span>`;
}

@Pipe({name: 'uiDate'})
export class UiDatePipe implements PipeTransform {
    // 保持與 Angular 日期 pipe 相同的空值行為。
    transform(value: string | number | Date | null, language: UiLanguage): string {
        return value == null || value === '' ? '' : formatUiDate(value, language);
    }
}
