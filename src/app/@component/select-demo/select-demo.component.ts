import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';


@Component({
  selector: 'app-select-demo',
  imports: [FormsModule,MatFormFieldModule, MatSelectModule],
  templateUrl: './select-demo.component.html',
  styleUrl: './select-demo.component.scss'
})
export class SelectDemoComponent {
  selectedAnimal!:string;

  selectedLocation!:string;


  cities=[
    {id:1,name:'台北'},
    {id:2,name:'台中'},
    {id:3,name:'高雄'}
  ]


  selected = 'option1';
  selectData!:'';

}
