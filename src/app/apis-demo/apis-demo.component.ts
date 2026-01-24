import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { UsersService } from '../services/users.service';
import { PostsService } from '../services/posts.service';

@Component({
  selector: 'app-apis-demo',
  imports: [NgFor],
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
  dynamicUsers: any = [];

  getDynamicUsersList(){
    this.usersService.GetDymamicUsers().subscribe((data: any)=>{
        this.dynamicUsers = data;
    });
  }

  hideDynamicUsersList(){
   this.dynamicUsers = [];
  }
}
