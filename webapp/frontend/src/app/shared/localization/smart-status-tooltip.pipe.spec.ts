import {SmartStatusTooltipPipe} from './smart-status-tooltip.pipe';

describe('S.M.A.R.T. status tooltip', () => {
    const pipe = new SmartStatusTooltipPipe();
    const previous = 'Attribute has previously failed manufacturer SMART threshold';
    const highFailureRate = 'Observed Failure Rate for Non-Critical Attribute is greater than 20%';

    it('shows Traditional Chinese above the original reason', () => {
        const original = 'Attribute is failing recommended SMART threshold';

        expect(pipe.transform(original, 'zh-TW')).toBe(`此屬性未達建議的 S.M.A.R.T. 門檻。\n${original}`);
    });

    it('translates both reasons when the ATA backend joins them without a separator', () => {
        const original = previous + highFailureRate;

        expect(pipe.transform(original, 'zh-TW'))
            .toBe(`此屬性曾未達製造商設定的 S.M.A.R.T. 門檻。非關鍵屬性的觀測故障率高於 20%。\n${original}`);
    });

    it('keeps the original alone in English mode or when the reason is unknown', () => {
        const unknown = previous + 'New diagnostic policy';

        expect(pipe.transform(previous, 'en')).toBe(previous);
        expect(pipe.transform(unknown, 'zh-TW')).toBe(unknown);
        expect(pipe.transform(undefined, 'zh-TW')).toBe('');
    });
});
