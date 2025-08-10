import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  products=[
    {name:'laptop', brand:'hp'},
    {name:'mobile', brand:'samsung'}
  ];
  constructor(private http:HttpClient) { }

  getProductDetails()
  {
    return this.products;
  }

  getProductsFromAPI()
  {
    const url = "https://dummyjson.com/products";
    return this.http.get(url);
  }
}
