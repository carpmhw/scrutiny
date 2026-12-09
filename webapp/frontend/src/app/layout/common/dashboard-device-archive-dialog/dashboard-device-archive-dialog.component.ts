import {Component, Inject, OnInit} from '@angular/core';
import {LanguageService} from 'app/shared/localization/language.service';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {DashboardDeviceArchiveDialogService} from 'app/layout/common/dashboard-device-archive-dialog/dashboard-device-archive-dialog.service';

@Component({
  selector: 'app-dashboard-device-archive-dialog',
  templateUrl: './dashboard-device-archive-dialog.component.html',
  styleUrls: ['./dashboard-device-archive-dialog.component.scss'],
})
export class DashboardDeviceArchiveDialogComponent implements OnInit {

    // 先翻譯確認文案，再插入原始裝置名稱。
    constructor(
        public dialogRef: MatDialogRef<DashboardDeviceArchiveDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: {scrutiny_uuid: string, title: string},
        private _archiveService: DashboardDeviceArchiveDialogService,
        public readonly language: LanguageService,
    ) {
    }

  ngOnInit(): void {
  }

  onArchiveClick(): void {
      this._archiveService.archiveDevice(this.data.scrutiny_uuid)
          .subscribe((data) => {
              this.dialogRef.close(data);
          });

  }
}
