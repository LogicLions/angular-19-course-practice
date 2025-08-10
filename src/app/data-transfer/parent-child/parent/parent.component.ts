import { Component } from '@angular/core';
import { ChildComponent } from "../child/child.component";
import { FormsModule, NgModel } from '@angular/forms';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-parent',
  imports: [FormsModule,ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
  name:string = '';
  userCity:string = '';

  getUserName(val:string)
  {
    this.name = val;
  }

  changeCity(city:string)
  {
    this.userCity = city;
  }
}
