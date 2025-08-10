import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './reactive-forms.component.html',
  styleUrl: './reactive-forms.component.css'
})
export class ReactiveFormsComponent {
  // using FormGroup and Validators
  userForm = new FormGroup({
    name:new FormControl('', [Validators.required, Validators.minLength(4)]),
    email:new FormControl('', [Validators.required, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$')]),
    password:new FormControl('', [Validators.required, Validators.minLength(8)])
  });

  submitUserForm()
  {
    console.log(this.userForm.value);
  }

  get name()
  {
    return this.userForm.get('name');
  }

  get email()
  {
    return this.userForm.get('email');
  }

  get password()
  {
    return this.userForm.get('password');
  }



  // using form group 
  profileForm = new FormGroup({
    name : new FormControl(),
    email : new FormControl()
  });

  submitProfileForm()
  {
    console.log(this.profileForm.value);    
  }

  setProfileValues()
  {
    this.profileForm.setValue({
      name:'Slash',
      email:'slash@gnr.com'
    });
  }





  // using form control
  userName = new FormControl();
  age = new FormControl();

  displayValues()
  {
    console.log(this.userName.value);
    console.log(this.age.value);    
  }
  setValues()
  {
    this.userName.setValue('John')
    this.age.setValue(35)
  }

  
}
