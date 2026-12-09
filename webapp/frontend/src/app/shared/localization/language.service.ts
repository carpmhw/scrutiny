import {APP_BASE_HREF, DOCUMENT} from '@angular/common';
import {Inject, Injectable, Optional} from '@angular/core';
import {BehaviorSubject} from 'rxjs';

export type UiLanguage = 'en' | 'zh-TW';

@Injectable({providedIn: 'root'})
export class LanguageService {
    private readonly storageKey: string;
    private readonly language = new BehaviorSubject<UiLanguage>('en');
    readonly current$ = this.language.asObservable();

    // 以部署路徑隔離偏好，避免同一來源下的多個 Scrutiny 站台互相覆寫。
    constructor(
        @Inject(DOCUMENT) private readonly page: Document,
        @Optional() @Inject(APP_BASE_HREF) baseHref: string | null
    ) {
        this.storageKey = 'scrutiny.language:' + (baseHref ?? '/web');
        try {
            if (page.defaultView?.localStorage.getItem(this.storageKey) === 'zh-TW') {
                this.language.next('zh-TW');
            }
        } catch {
            // 瀏覽器禁止存取偏好時，介面仍可從英文啟動。
        }
        this.page.documentElement.lang = this.current;
    }

    get current(): UiLanguage {
        return this.language.value;
    }

    // 先更新本次使用的語言；無法儲存偏好時仍能正常切換。
    setLanguage(language: UiLanguage): void {
        if (language === this.current) {
            return;
        }
        this.page.documentElement.lang = language;
        this.language.next(language);
        try {
            this.page.defaultView?.localStorage.setItem(this.storageKey, language);
        } catch {
            // 本次開啟的頁面已套用選擇，不影響使用者繼續操作。
        }
    }
}
