import { Component } from '@angular/core';
import { Child2Component } from '../child2/child2.component';

@Component({
  selector: 'app-parent2',
  imports: [Child2Component],
  templateUrl: './parent2.component.html',
  styleUrl: './parent2.component.css'
})
export class Parent2Component {
  // Pass data in parent component from child
  employees: string[] = [];
  
  handleEmployees(emps:string[]) {
    this.employees = emps;
  }
}
