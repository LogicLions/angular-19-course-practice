import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-style',
  imports: [],
  templateUrl: './dynamic-style.component.html',
  styleUrl: './dynamic-style.component.css'
})
export class DynamicStyleComponent {
  bgColor="yellow";  
  fontSize = "30";

  headingBig = "70";
  headingSmall = "30";
  headingColor = "green";

  displayBig = false;

  toggleSize()
  {
    this.displayBig = !this.displayBig; 
  }
}
