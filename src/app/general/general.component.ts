import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';

@Component({
  selector: 'app-general',
  imports: [FormsModule, NgSwitch, NgSwitchCase, NgSwitchDefault],
  templateUrl: './general.component.html',
  styleUrl: './general.component.css'
})
export class GeneralComponent {
  // general
  title = "Dharmi First Demo";
  name:string = "Dharmi Tarapara";
  data:string|number = 'Meet'
  userName = "";
  displayUserName = "";
  email = "";
  displayEmail = "";
  
  updateName(name: string) {
    this.name = name;
    this.data = 0;
  }

  handleclickEvent(){
    alert("Function Called!");
    this.otherFunction();
    // this.handleclickEvent(); // will work but go infinite loop
     let x = 30;
    console.log(x);
  }

  otherFunction(){
    alert("other function");
  }


  //  Get and Set Input field Value
  getName(event: Event) {
    const inputName = (event.target as HTMLInputElement).value
    console.log(inputName); 
    this.userName = inputName;
  }

  showName() {
    this.displayUserName = this.userName;
  }

  setName() {
    this.userName = "Dharmi";
  }

  getEmail(val: string) {
    this.displayEmail = val;
  }

  setEmail() {
    this.email = "default@gmail.com";
  }


  // Two Way  Binding
  nameTwo=""; 

  // Dynamic Style
   backgroundColor = "red";
   fontSize="30px";
   zoom = false;
   headingSizeBig="60px";
   headingSizeSmall="20px";

  // Directives in Angular
  // Important: For and If-else Directives available in there respective components
  
   color="";

   changeColor(color: string){
    this.color = color;
   }
}
