import {localizeSmartDescription} from './smart-description';

describe('S.M.A.R.T. attribute descriptions', () => {
    const ataPowerCycles = 'This attribute indicates the count of full hard disk power on/off cycles.';
    const nvmePowerCycles = 'Contains the number of power cycles.';
    const scsiDefects = "The grown defect count shows the amount of swapped (defective) blocks since the drive was shipped by it's vendor. Each additional defective block increases the count by one.";

    it('translates current descriptions for ATA, NVMe and SCSI', () => {
        expect(localizeSmartDescription('ATA', 12, ataPowerCycles, 'zh-TW')).toBe('記錄硬碟完整通電與斷電的循環次數。');
        expect(localizeSmartDescription('NVMe', 'power_cycles', nvmePowerCycles, 'zh-TW')).toBe('記錄電源循環次數。');
        expect(localizeSmartDescription('SCSI', 'scsi_grown_defect_list', scsiDefects, 'zh-TW'))
            .toBe('記錄硬碟自製造商出貨後，因缺陷而被替換的區塊數。每新增一個缺陷區塊，計數就加一。');
    });

    it('keeps the API description in English mode or if the upstream description changes', () => {
        const revised = 'Counts both manual and automatic power cycles.';

        expect(localizeSmartDescription('ATA', '12', ataPowerCycles, 'en')).toBe(ataPowerCycles);
        expect(localizeSmartDescription('NVMe', 'power_cycles', revised, 'zh-TW')).toBe(revised);
    });

    it('preserves unknown and empty descriptions', () => {
        expect(localizeSmartDescription('ATA', 999, 'Vendor-defined counter.', 'zh-TW')).toBe('Vendor-defined counter.');
        expect(localizeSmartDescription('NVMe', 'temperature', '', 'zh-TW')).toBe('');
        expect(localizeSmartDescription('USB', 12, ataPowerCycles, 'zh-TW')).toBe(ataPowerCycles);
    });
});
