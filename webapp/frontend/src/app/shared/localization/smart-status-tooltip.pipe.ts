import {Pipe, PipeTransform} from '@angular/core';
import {UiLanguage} from './language.service';

const previouslyFailed = 'Attribute has previously failed manufacturer SMART threshold';
const translations = new Map([
    [previouslyFailed, '此屬性曾未達製造商設定的 S.M.A.R.T. 門檻。'],
    ['Attribute is failing manufacturer SMART threshold', '此屬性目前未達製造商設定的 S.M.A.R.T. 門檻。'],
    ['Attribute is failing recommended SMART threshold', '此屬性未達建議的 S.M.A.R.T. 門檻。'],
    ['Observed Failure Rate for Critical Attribute is greater than 10%', '關鍵屬性的觀測故障率高於 10%。'],
    ['Observed Failure Rate for Non-Critical Attribute is greater than 20%', '非關鍵屬性的觀測故障率高於 20%。'],
    ['Observed Failure Rate for Non-Critical Attribute is greater than 10%', '非關鍵屬性的觀測故障率高於 10%。'],
    ['Observed Failure Rate for Attribute is greater than 10%', '該屬性的觀測故障率高於 10%。'],
    ['Could not determine Observed Failure Rate for Critical Attribute', '無法判定關鍵屬性的觀測故障率。'],
    ['Attribute is much larger than zero', '此屬性的數值遠大於零。'],
    ['Attribute is non-zero', '此屬性的數值不為零。'],
    ['Attribute is within the configured override thresholds', '此屬性的數值符合自訂門檻。'],
]);

@Pipe({name: 'smartStatusTooltip'})
export class SmartStatusTooltipPipe implements PipeTransform {
    // 只在完整辨識診斷原因時顯示譯文，避免上游改字後仍呈現不完整的解釋。
    transform(reason: string | null | undefined, language: UiLanguage): string {
        if (!reason || language !== 'zh-TW') {
            return reason ?? '';
        }

        let translated = translations.get(reason);
        if (!translated && reason.startsWith(previouslyFailed)) {
            // ATA 會把曾經未達門檻的訊息接在觀測結果前，中間沒有分隔字元。
            const additionalReason = translations.get(reason.slice(previouslyFailed.length));
            if (additionalReason) {
                translated = translations.get(previouslyFailed) + additionalReason;
            }
        }

        return translated ? `${translated}\n${reason}` : reason;
    }
}
