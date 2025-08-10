import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent {
  counter:number=0;

  handleCounter(value:string){
    if(value=='minus' && this.counter != 0){
       this.counter -=1;
    }
    else if(value == 'plus'){
      this.counter +=1;
    }
    else {
      this.counter = 0;
    }
  }
}
