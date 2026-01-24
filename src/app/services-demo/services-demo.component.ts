import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ProductModel } from '../Model/ProductModel';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-services-demo',
  imports: [NgFor],
  templateUrl: './services-demo.component.html',
  styleUrl: './services-demo.component.css'
})
export class ServicesDemoComponent {
  products: ProductModel[] = [];
 
  constructor(private productService: ProductService){}

  getProductData(){
    this.products = this.productService.getProductData();
  }
}
