import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-child2',
  imports: [],
  templateUrl: './child2.component.html',
  styleUrl: './child2.component.css'
})
export class Child2Component {
// Pass data in parent component from child
employees =["Dharmi Employee", "Meet Employee", "Yash Employee"];

@Output() getEmployees = new EventEmitter();

// ngOnInit(){
//   this.getEmployees.emit(this.employees);
// }

loadData(){
  this.getEmployees.emit(this.employees);
}
}
