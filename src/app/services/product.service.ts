import { Injectable } from '@angular/core';
import { ProductModel } from '../Model/ProductModel';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient){
    console.log("Product Service");
  }

  getProductData(): ProductModel[] {
    return [
      { name: 'mobile', brand: 'Samsung', price: 20000 },
      { name: 'laptop', brand: 'Asus', price: 200000 }
    ];
  }

  getDynamicProductList(){
    const url = "https://dummyjson.com/products";
    return this.http.get(url);
  }
 
}
