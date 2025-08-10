import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-effects',
  imports: [],
  templateUrl: './effects.component.html',
  styleUrl: './effects.component.css'
})
export class EffectsComponent {
  userName=signal('John');
  count=signal(0);
  displayHeading=false;

  constructor()
  {
    effect(()=>{
      console.log(this.userName());
      if(this.count()==2)
        {
          this.displayHeading = true;
          setTimeout(()=>{
            this.displayHeading = false
          },2000)
        }
        else
        {
          this.displayHeading = false;
        }      
    });
  }

  toggleHeading()
  {
    this.count.set(this.count()+1);
  }
}
