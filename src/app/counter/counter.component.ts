import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent {
  count = 0;

  // handleDecrement(){
  //   this.count--;
  // }

  // handleReset(){
  //    this.count = 0;
  // }

  // handleIncrement(){
  //    this.count++;
  // }

   handleCounter(val: string){
    if(val == 'Increment')
    {
      this.count++;
    }
    else if(val == 'Decrement' && this.count != 0)
    {
       this.count--;
    }
    else {
      this.count = 0;
    }
  }
}
