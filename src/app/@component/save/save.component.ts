import { Component } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatRadioModule} from '@angular/material/radio';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-save',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule,MatRadioModule,FormsModule],
  templateUrl: './save.component.html',
  styleUrl: './save.component.scss'
})
export class SaveComponent {

  ngOnInit(): void {
    document.cookie='username=Blair; path=/; max-age=3600; secure; SameSite=Strict;' //max-age用秒數計算
    document.cookie='userId=123; path=/; max-age=3600; secure; SameSite=Strict;'
    document.cookie='userNumber=233; path=/; max-age=3600; secure; SameSite=Strict;'
    //鍵值(key值)**唯一值   value值
    //username           = Blair
    this.getCookie('userNumber');

    localStorage.setItem('name1', 'Allen');
    sessionStorage.setItem('name2', 'Alex');

    console.log(localStorage.getItem('name1'));
    console.log(sessionStorage.getItem('name2'));
  }


  getCookie(name:string){
    let cookies=document.cookie.split(';');//以分號做切割
    for(let cookie of cookies) {
      const[key,value]=cookie.trim().split('=');
      //trim()這個函式是移除空格
      if(key==name) {
        console.log(value);
        return value;
      }
    }
    return null;
  }


  radio!:string;

  changeBtn(event:any) {
    console.log(event.value);
  }

  check1!: string;
  check2!: string;


  options=[
    {label:'多選一',checked:false},
    {label:'多選二',checked:false},
    {label:'多選三',checked:false},
  ]

  logSelected() {
    console.log(this.options);
    let result = [];
    for(let i = 0; i < this.options.length; i++) {
      if(this.options[i].checked==true) {
        result.push(this.options[i].label)
      }
    }
    return result;
  }

}
