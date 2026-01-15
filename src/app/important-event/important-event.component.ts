import { Component } from '@angular/core';

@Component({
  selector: 'app-important-event',
  imports: [],
  templateUrl: './important-event.component.html',
  styleUrl: './important-event.component.css'
})
export class ImportantEventComponent {

  handleEvent(event: any) {
    console.log("function called:Type", event.type);
    // console.log("function called: Target", event.target);
    // console.log("function called: Target name", event.target.name);
  }
}
