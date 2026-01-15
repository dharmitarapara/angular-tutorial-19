import { Component, effect, signal, computed , WritableSignal } from '@angular/core';
import { ComponentFixtureAutoDetect } from '@angular/core/testing';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.component.html',
  styleUrl: './signals.component.css'
})
export class SignalsComponent {

  //Signal
  // count = signal(10);
  // x = 20;

  // constructor(){
  //   effect(()=>{
  //     console.log("X: " + this.x);
  //     console.log("Signal: " + this.count());
  //   })
  // }

  // updateSignal(){
  //   this.count.set(this.count() + 1)
  // }

  // updateValue(){
  //   this.x = this. x + 1;
  // }

  // DataType of Signals

  // data = signal<number | string>(10);
  data: WritableSignal<number | string> = signal<number | string>(10);

  updateSignal(){
    this.data.set("Hello")
  }

  // Define a computed signal
  a = signal(10);
  b = signal(20);
  c = computed(() => this.a() + this.b());

  updateA(){
     this.a.set(100);
  }
}
