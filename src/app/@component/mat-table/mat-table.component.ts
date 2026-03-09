import {AfterViewInit, Component, ViewChild} from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {ChangeDetectionStrategy, } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {provideNativeDateAdapter} from '@angular/material/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mat-table',
  providers: [provideNativeDateAdapter()],
  imports: [MatTableModule, MatPaginatorModule,MatIconModule,MatFormFieldModule, MatInputModule, MatDatepickerModule,FormsModule,CommonModule],
  templateUrl: './mat-table.component.html',
  styleUrl: './mat-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})


export class MatTableComponent implements AfterViewInit {
  displayedColumns: string[] = ['position', 'name', 'weight', 'symbol','age'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  inputData: string = '';
  getText(event: Event) {

    // //方法一
    // console.log(this.inputData);
    // // console.log((event.target as HTMLInputElement).value) ;
    // let filterData = [];
    // for (let data of ELEMENT_DATA) {
    //   if(data.name.indexOf(this.inputData)!= -1) {
    //     filterData.push(data);
    //   }
    // }
    // console.log(filterData);
    // this.dataSource.data = filterData;


    //方法二
    let filterValue=this.inputData;

    this.dataSource.filterPredicate= (
      data: PeriodicElement,
      filter: string,
    ) => {
      return(
        data.name.includes(filter) ||
        data.symbol.includes(filter)
      );
    }

    this.dataSource.filter=filterValue;

    //當有paginator(分頁)時，搜尋後可以回到第一頁
    if(this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }


// 時間選擇器
  // minDate!: string;
  // maxDate!: string;

  selectDate=''
  minDate = new Date('2025-12-25')
  maxDate = new Date('2028-01-01')

  ngOnInit(): void {
    // this.minDate = new Date(). toISOString(). slice(0,10);
    // console.log(this.minDate);
//當 minDate 被設定為 2026-02-10 時，使用者在打開日期選單時，今天以前的所有日期都會變成灰色、無法點選。
//因為 .toISOString() 會固定回傳 UTC 0 的時間。
//如果你在台灣時間（UTC+8）的早上 7 點以前執行這段代碼，toISOString() 抓到的會是格林威治時間的「昨天」。
//解決方法（如果你發現日期少一天）： 可以改用這種方式來抓本地日期： this.minDate = new Date().toLocaleDateString('sv-SE'); (註：'sv-SE' 是一個小技巧，它會強制輸出 YYYY-MM-DD 格式)

  }
}


export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
  age: number;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H', age: 20},
  {position: 2, name: 'Helium', weight: 4.0026, symbol: 'He', age: 102},
  {position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li', age: 200},
  {position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be', age: 24},
  {position: 5, name: 'Boron', weight: 10.811, symbol: 'B', age: 15},
  {position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C', age: 90},
  {position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N', age: 58},
  {position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O', age: 76},
  {position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F', age: 45},
  {position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne', age: 59},
  {position: 11, name: 'Sodium', weight: 22.9897, symbol: 'Na', age: 38},
  {position: 12, name: 'Magnesium', weight: 24.305, symbol: 'Mg', age: 89},
  {position: 13, name: 'Aluminum', weight: 26.9815, symbol: 'Al', age: 50},
  {position: 14, name: 'Silicon', weight: 28.0855, symbol: 'Si', age: 457},
  {position: 15, name: 'Phosphorus', weight: 30.9738, symbol: 'P', age: 875},
  {position: 16, name: 'Sulfur', weight: 32.065, symbol: 'S', age: 89},
  {position: 17, name: 'Chlorine', weight: 35.453, symbol: 'Cl', age: 68},
  {position: 18, name: 'Argon', weight: 39.948, symbol: 'Ar', age: 97},
  {position: 19, name: 'Potassium', weight: 39.0983, symbol: 'K', age: 573},
  {position: 20, name: 'Calcium', weight: 40.078, symbol: 'Ca', age: 56},
];
