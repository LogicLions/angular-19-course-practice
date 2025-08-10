import { Component, computed, effect, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.component.html',
  styleUrl: './signals.component.css'
})
export class SignalsComponent {
  x=10;

  count = signal(20);

  id = signal<number|string>(30); //defining data type of value of signal
  name : WritableSignal<number|string> = signal(100); // defining data type of signal as well as as data type of its value
  address : Signal<string> = computed(()=> 'abcd'); // computed signal // cant change its value // its like constant.

  constructor()
  {
    effect(()=>
      console.log(this.count()),            
    );
  }

  increaseCount()
  {
    this.count.set(this.count()+1); // by using set method
    this.count.update((val)=>val+1); //by using update method
  }

  updateId()
  {
    this.id.set('Mango');
  }

  //Computed Signals
  a = signal(2);
  b = signal(3);
  c = computed(()=> this.a() + this.b()); // cant change its value directly but if its dependent on something (a) then it can automatically 
                                          // gets changed. means already computed value.

  IncreaseA()
  {
    this.a.update((val)=>val+1);
  }
}
