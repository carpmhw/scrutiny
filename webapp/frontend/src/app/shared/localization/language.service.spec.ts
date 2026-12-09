import {LanguageService} from './language.service';
import {TranslatePipe} from './translate.pipe';

describe('Web interface language', () => {
    const baseHref = '/localization-test/web';
    const key = 'scrutiny.language:' + baseHref;
    let page: Document;

    beforeEach(() => {
        page = document.implementation.createHTMLDocument();
        Object.defineProperty(page, 'defaultView', {value: window});
        localStorage.removeItem(key);
    });

    afterEach(() => localStorage.removeItem(key));

    it('defaults to English for an unsupported preference', () => {
        localStorage.setItem(key, 'fr');
        const language = new LanguageService(page, baseHref);

        expect(language.current).toBe('en');
        expect(page.documentElement.lang).toBe('en');
    });

    it('restores the chosen language for this deployment only', () => {
        new LanguageService(page, baseHref).setLanguage('zh-TW');

        expect(new LanguageService(page, baseHref).current).toBe('zh-TW');
        expect(page.documentElement.lang).toBe('zh-TW');
        expect(new LanguageService(page, '/another/web').current).toBe('en');
    });

    it('updates translated text and falls back to English when no translation exists', () => {
        const language = new LanguageService(page, baseHref);
        const pipe = new TranslatePipe();

        expect(pipe.transform('language', language.current)).toBe('Language');
        language.setLanguage('zh-TW');
        expect(pipe.transform('language', language.current)).toBe('語言');
        expect(pipe.transform('product', language.current)).toBe('Scrutiny');
    });

    it('still changes the document language when browser storage is blocked', () => {
        spyOn(Storage.prototype, 'getItem').and.throwError('Storage blocked');
        spyOn(Storage.prototype, 'setItem').and.throwError('Storage blocked');

        const language = new LanguageService(page, baseHref);
        language.setLanguage('zh-TW');

        expect(language.current).toBe('zh-TW');
        expect(page.documentElement.lang).toBe('zh-TW');
    });
});
