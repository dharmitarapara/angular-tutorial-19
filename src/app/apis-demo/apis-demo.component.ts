import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { UsersService } from '../services/users.service';
import { PostsService } from '../services/posts.service';
import { User } from '../../interfaces/User';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-apis-demo',
  imports: [NgFor, FormsModule],
  templateUrl: './apis-demo.component.html',
  styleUrl: './apis-demo.component.css'
})
export class ApisDemoComponent {
  // API call Service
  dynamicProducts: any = [];

  constructor(private productService: ProductService, private usersService: UsersService, private postsService: PostsService){}
  
  getDynamicProductList(){
    this.productService.getDynamicProductList().subscribe((data: any)=>{
        this.dynamicProducts = data.products;
     });
  }

  hideDynamicProductList(){
   this.dynamicProducts = [];
  }

  //API call With JSON Server
  dynamicUsers: User[] = [];
  selectedUser: User|undefined|null;

  getDynamicUsersList(){
    this.usersService.GetDymamicUsers().subscribe((data: User[])=> {
      this.dynamicUsers = data;
    });
  }

  hideDynamicUsersList(){
   this.dynamicUsers = [];
   this.selectedUser = null;
  }

  getDynamicUser(id: string){
    this.usersService.GetDymamicUser(id).subscribe((result) => {
      this.selectedUser = result;
    });
  }

  addUpdateUser(id: string|undefined|null, user: User, userForm: NgForm) {
    if (user.name && user.email && user.age){
      if (id)
      {
        const userData = {...user, id: id};
        this.usersService.UpdateUser(userData).subscribe((result) => {
          if(result) {
              userForm.reset();
              this.selectedUser = null;
              this.getDynamicUsersList();
          }
        });
      }
      else {
        this.usersService.SaveUser(user).subscribe((result) => {
          if(result) {
              userForm.reset();
              this.getDynamicUsersList();
          }
        });
      }
    }
  }

  deleteUser(id: string){
    this.usersService.DeleteUser(id).subscribe((result) => {
     if(result) {
      this.getDynamicUsersList();
     }
    });
  }
}
