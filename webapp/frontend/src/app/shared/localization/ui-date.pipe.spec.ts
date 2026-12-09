import {DeviceHoursPipe} from '../device-hours.pipe';
import {formatChartTooltipDate, UiDatePipe} from './ui-date.pipe';

describe('Localized dates and power-on time', () => {
    it('formats the same local time for English and Taiwan', () => {
        const timestamp = new Date(2026, 11, 9, 15, 42).valueOf();
        const date = new UiDatePipe();

        expect(date.transform(timestamp, 'en')).toBe('December 09, 2026 - 15:42');
        expect(date.transform(timestamp, 'zh-TW')).toBe('2026年12月9日 15:42');
    });

    it('updates an open chart tooltip without rebuilding its content', () => {
        const page = document.documentElement;
        const previousLanguage = page.lang;
        const tooltip = document.createElement('div');
        tooltip.innerHTML = formatChartTooltipDate(new Date(2026, 11, 9, 15, 42).valueOf());
        document.body.appendChild(tooltip);

        try {
            page.lang = 'en';
            expect(tooltip.innerText).toBe('December 09, 2026 - 15:42');
            page.lang = 'zh-TW';
            expect(tooltip.innerText).toBe('2026年12月9日 15:42');
        } finally {
            page.lang = previousLanguage;
            tooltip.remove();
        }
    });

    it('preserves the selected time unit and updates its wording', () => {
        const hours = new DeviceHoursPipe();
        const options = {units: ['d', 'h']};

        expect(hours.transform(25, 'device_hours', options, 'en')).toBe('25 hours');
        expect(hours.transform(25, 'device_hours', options, 'zh-TW')).toBe('25 小時');
        expect(hours.transform(25, 'humanize', options, 'en')).toBe('1 day, 1 hour');
        expect(hours.transform(25, 'humanize', options, 'zh-TW')).toBe('1 天、1 小時');
    });
});
