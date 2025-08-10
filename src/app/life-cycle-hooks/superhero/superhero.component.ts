import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-superhero',
  imports: [],
  templateUrl: './superhero.component.html',
  styleUrl: './superhero.component.css'
})
export class SuperheroComponent {
  @Input() counter:number = 0;
  name:string = "1. Batman"
  constructor()  // Initializing component. executed before component UI loaded.
  {
    console.log("Constructor");
    this.name = "2. Robin";
  }
  
  ngOnInit()  // Executes after component is initialized (after constructor) and before component UI is loaded.
  {
    console.log("ngOnInit");
    this.name = "3. Superman";
  }

  ngOnChanges()  // Executes when any changes happens to this component e.g. here counter
  {
    console.log("ngOnChanges");
    
  }

  ngOnDestroy() // Executes after component is disappeared from UI.
  {
    console.log("ngOnDestroy");    
  }
}
