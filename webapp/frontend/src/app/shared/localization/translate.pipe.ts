import {Pipe, PipeTransform} from '@angular/core';
import {UiLanguage} from './language.service';
import {messages} from './messages';

@Pipe({name: 'uiText'})
export class TranslatePipe implements PipeTransform {
    // 將語系當作純 pipe 的輸入，讓既有元件在切換時只更新文案。
    transform(key: string, language: UiLanguage, values?: Record<string, string | number>): string {
        const message = messages[key];
        const text = (language === 'zh-TW' ? message?.[1] : undefined) ?? message?.[0] ?? key;
        return values ? text.replace(/\{(\w+)\}/g, (placeholder, name) => String(values[name] ?? placeholder)) : text;
    }
}
