import { Component } from '@angular/core';

@Component({
  selector: 'app-for-loop',
  imports: [],
  templateUrl: './for-loop.component.html',
  styleUrl: './for-loop.component.css'
})
export class ForLoopComponent {
  users = ["John","Von","Fon"];
  students = 
  [
    { name:'John', id:1 },
    { name:'Von', id:2 },
    { name:'Fon', id:3 }
  ];

  GetName(val:string)
  {
    console.log(val);
  }
}
