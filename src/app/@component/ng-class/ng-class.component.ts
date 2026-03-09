import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {MatTabsModule} from '@angular/material/tabs';
import {MatButtonModule} from '@angular/material/button';
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-ng-class',
  imports: [CommonModule, MatTabsModule, MatButtonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './ng-class.component.html',
  styleUrl: './ng-class.component.scss'
})
export class NgClassComponent {
  isSelected: boolean= false;
  ngClassBoolean: boolean= true;
  isTrue= true;

  toggleSelected(){
    this.isSelected=!this.isSelected
  }

  getClassCss() {
    if(this.isTrue) {
      return 'test'
    } else {
      return ''
    }
  };


  //動態Tabs
  links = [
    {label:'mat-Table', path: 'matTable'},
    {label:'GPT-Api', path: 'GPTApi'},
    {label:'third_', path: 'third'},
  ];
  activeLink = this.links[0];

  // addLink() {
  //   this.links.push(`Link ${this.links.length + 1}`);
  // }

}
