import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {DetailService} from 'app/modules/detail/detail.service';
import {LanguageService} from 'app/shared/localization/language.service';

@Component({
    selector: 'app-detail-settings',
    templateUrl: './detail-settings.component.html',
    styleUrls: ['./detail-settings.component.scss']
})
export class DetailSettingsComponent {

    friendlyName: string;

    // 語系只套用到設定文案；使用者輸入的硬碟名稱保留原樣。
    constructor(
        private _detailService: DetailService,
        private _dialogRef: MatDialogRef<DetailSettingsComponent>,
        @Inject(MAT_DIALOG_DATA) public data: { scrutiny_uuid: string, friendly_name: string },
        public readonly language: LanguageService
    ) {
        this.friendlyName = data.friendly_name;
    }

    saveSettings(): void {
        this._detailService.setFriendlyName(this.data.scrutiny_uuid, this.friendlyName)
            .subscribe(friendlyName => this._dialogRef.close(friendlyName));
    }
}
