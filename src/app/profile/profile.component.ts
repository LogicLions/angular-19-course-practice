import { Component } from "@angular/core";

@Component ({
    selector:'app-profile',
    templateUrl: './profile.Component.html',
    styleUrl: './profile.component.css'
})

export class ProfileComponent{
  title:string = 'Sachin'; // variable in class
  message:string = 'How are you?';

  name:string|number="John"; // multiple type variable
  other:any="Any Value";   // any type value can be saved.

  handleClick()
  {
    let count:number = 1;  //property in function
    this.name = 123;
    alert("function called");
    this.otherFunction();
  }

  otherFunction()
  {
    this.other=456;
    console.log("other function called");
  }

  sum(a:number, b:number)
  {
    console.log(a+b);
  }
}