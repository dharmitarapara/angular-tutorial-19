import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  // Dynamic Routing
  name: null | string = "";

  constructor(private route:ActivatedRoute){

  }

  ngOnInit(){
    this.route.params.subscribe((data) => {
      this.name=data['name'];
    })
  }

  // How to reuse component in Angular, User from Parent Component
  @Input() user: string = "";
}
