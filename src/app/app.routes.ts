import { Routes } from '@angular/router';
import { MatTableComponent } from './@component/mat-table/mat-table.component';
import { GPTApiComponent } from './@component/gptapi/gptapi.component';
import { NgClassComponent } from './@component/ng-class/ng-class.component';
import { ThirdComponent } from './@component/third/third.component';
import { SelectDemoComponent } from './@component/select-demo/select-demo.component';
import { PieChartComponent } from './@component/pie-chart/pie-chart.component';
import { RwdComponent } from './@component/rwd/rwd.component';
import { SideNavComponent } from './@component/side-nav/side-nav.component';
import { SaveComponent } from './@component/save/save.component';
import { DialogComponent } from './@component/dialog/dialog.component';
import { Dialog2Component } from './@component/dialog2/dialog2.component';

export const routes: Routes = [
  {path: 'matTable', component: MatTableComponent},
  {path: 'GPTApi', component: GPTApiComponent},
  {path: 'ngClass',component: NgClassComponent,
    children:[{path: 'matTable', component: MatTableComponent},
      {path: 'GPTApi', component: GPTApiComponent},
      {path: 'third', component: ThirdComponent},
    ]},
  {path: 'select', component: SelectDemoComponent},
  {path: 'pie-chart', component: PieChartComponent},
  {path: 'RWD', component: RwdComponent},
  {path: 'side-nav', component: SideNavComponent},
  {path: 'save', component: SaveComponent},
  {path: 'dialog', component: DialogComponent},
  {path: 'dialog2', component: Dialog2Component},

];
