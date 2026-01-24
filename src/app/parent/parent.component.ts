import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { UserComponent } from '../user/user.component';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent, UserComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
  // Pass Data to child component
  userName = "Dharmi";
  selectedUserValue = "";
  users=["Dharmi", "Meet", "Yash"];
  
  onUserChange(selectedUser: string){
    this.selectedUserValue = selectedUser;
  }

}
