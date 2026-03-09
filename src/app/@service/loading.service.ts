import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {

  constructor() { }
  //建立兩個廣播系統
  private loading$= new BehaviorSubject<boolean>(false);
  private loading2$= new Subject<boolean>();

  //取得觀察物件
  _loading$=this.loading$.asObservable();
  _loading2$=this.loading2$.asObservable();
  //意思是把可發送資料的廣播系統轉成僅供訂閱，不能發送資料的observable

  //關閉loading
  hide() {
    this.loading$.next(false);
    this.loading2$.next(false);
  }
  //開啟loading
  show() {
    this.loading$.next(true);
    this.loading2$.next(true);
  }

  //next() 發送資料
  //subscribe() 被訂閱
  //.getValue



}
