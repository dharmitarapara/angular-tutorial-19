import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  constructor(private router: Router){}

  goToProfile(){
     this.router.navigate(['profile'], {queryParams:{secondName: 'Meet Tarapara'}})
  }

  users = [
      {
        id: 1,
        name: 'Alice',
        age: 20,
        email: 'alice@example.com'
      },
      {
        id: 2,
        name: 'Bob',
        age: 22,
        email: 'bob@example.com'
      },
      {
        id: 3,
        name: 'Sam',
        age: 30,
        email: 'sam@example.com'
      },
      {
        id: 4,
        name: 'peter',
        age: 35,
        email: 'peter@example.com'
      }
    ];
}
