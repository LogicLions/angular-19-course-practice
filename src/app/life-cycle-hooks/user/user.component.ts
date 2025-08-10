import { afterNextRender, afterRender, Component, ViewChild } from '@angular/core';
import { SuperheroComponent } from '../superhero/superhero.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-user',
  imports: [SuperheroComponent, NgIf],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  @ViewChild('superhero') SuperheroComponent:any;

  counter = 0;

  constructor()
  {    
    afterNextRender(()=>{
      console.log("afterNextRender", this.SuperheroComponent.counter);      
    });
    afterRender(()=>{
      console.log("afterRender", this.SuperheroComponent.counter);
    });
  }

  increaseCounter()
  {
    this.counter++;
  }
}
