import {ChangeDetectionStrategy, Component, inject, model, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { Dialog2Component } from '../dialog2/dialog2.component';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

export interface DialogData {
  animal: string;
  name: string;
}


@Component({
  selector: 'app-dialog',
  imports: [MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule,MatProgressSpinnerModule],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss'
})
export class DialogComponent {
   readonly animal = signal(''); //let animal = ''
  readonly name = model(''); //等於signal+雙向綁定
  readonly dialog = inject(MatDialog); //constructor(private dialog: MatDialog)

  openDialog(): void {
    const dialogRef = this.dialog.open(Dialog2Component, {
      //可直接在這裡設定大小
      width: '500px',
      height: '350px',
      data: {name: this.name(), animal: this.animal()},
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      if (result !== undefined) {
        this.animal.set(result);
        //set 代表更換值得意思
      }
    });
  }

}
