import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AIServiceService } from '../../@service/aiservice.service';

@Component({
  selector: 'app-gptapi',
  imports: [FormsModule],
  templateUrl: './gptapi.component.html',
  styleUrl: './gptapi.component.scss'
})
export class GPTApiComponent {

  constructor (private openaiService:AIServiceService) {}

  userInput='';
  reply='';

  send(){
    this.openaiService.sendMessage(this.userInput).subscribe({
      next:(res)=>{
        this.reply = res;
        console.log("ai回覆",res);

      },
      error:(err)=>{
        console.log(err);

      }
    })


  }

}
