import { BehaviorSubject } from 'rxjs';
import { LoadingService } from './@service/loading.service';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MatProgressSpinnerModule,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'mpApp';
  constructor(public loadingService: LoadingService) {}

  behaviorLoading: boolean = false;
  subjectLoading: boolean = false;

  ngOnInit(): void {
    let sub1 = this.loadingService._loading$.subscribe(value => {
      console.log("BehaviorSubjectloading:", value);
      this.behaviorLoading = value;
    });

    let sub2 = this.loadingService._loading2$.subscribe(value => {
      console.log("Subjectloading:", value);
      this.subjectLoading = value;

    });

  }

  onClick() {
    this.loadingService.show();
    setTimeout(() => {
      this.loadingService.hide();
    }, 5000);
  }


}
