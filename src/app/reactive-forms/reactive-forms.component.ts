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
  // Basic of Reactive Forms
  name1= new FormControl();
  password1= new FormControl();

  setValue(){
    this.name1.setValue('Dharmi');
    this.password1.setValue('12345678');
  }

  // Form Grouping Reactive Forms and Validations
  displayProfileData = "";

  profileForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, Validators.minLength(5)]),
    email: new FormControl('', [Validators.required, Validators.maxLength(50), Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$')])
  });

  // If you want to assign default value then do this:
  // profileForm = new FormGroup({
  //   name: new FormControl('meet'),
  //   password: new FormControl('4222'),
  //   email: new FormControl('fsg@ssf.com')
  // });

  setProfileValue(){
    this.profileForm.setValue({
      name: 'Dharmi',
      password: '123',
      email: "dharmi@123.com"
    })
  }

  onSubmit(){
    if (this.profileForm.invalid) {
      // Mark all controls as touched to trigger validations
      this.profileForm.markAllAsTouched();
      return;
    }
    
    this.displayProfileData = "Name: " + this.profileForm.value.name 
    + " || password: " + this.profileForm.value.password 
    + " || Email: " + this.profileForm.value.email;
  }

  get name(){
    return this.profileForm.get('name');
  }

   get password(){
    return this.profileForm.get('password');
  }

   get email(){
    return this.profileForm.get('email');
  }
}
