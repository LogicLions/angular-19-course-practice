import { NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directives',
  imports: [NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault],
  templateUrl: './directives.component.html',
  styleUrl: './directives.component.css',
})
export class DirectivesComponent {
  // ngIf
  headingColor = 'yellow';
  ngBgColor = 'orange'
  isLoggedOff = true;
  block = 1;

  changeHeading() {
    if (this.block != 3) {
      this.block++;
    }
  }

  // ngFor
  students = ['Amar', 'Akbar', 'Anthony'];
  studentData = [
    { id: 1, name: 'Amar', age: 45 },
    { id: 2, name: 'Akbar', age: 40 },
    { id: 3, name: 'Anthony', age: 35 },
  ];

  // ngSwitch
  color = "";
  changeColor(color:string)
  {
    this.color = color;
  }
}
