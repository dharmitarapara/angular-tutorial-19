import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-for-loop',
  imports: [CommonModule],
  templateUrl: './for-loop.component.html',
  styleUrl: './for-loop.component.css'
})
export class ForLoopComponent {
  users=["Dharmi", "Meet", "Yash"];
  usersEmpty = [];
  students = [
    {
      id: 1,
      name: 'Alice',
      age: 20,
      email: 'alice@example.com',
      subjects: ['Math', 'Physics', 'Chemistry']
    },
    {
      id: 2,
      name: 'Bob',
      age: 22,
      email: 'bob@example.com',
      subjects: ['Biology', 'History']
    }
  ];
}
