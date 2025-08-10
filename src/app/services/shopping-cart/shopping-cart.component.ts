import { Component } from '@angular/core';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-shopping-cart',
  imports: [],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.component.css'
})
export class ShoppingCartComponent {
  products:{name:string, brand:string}[] | undefined;
  apiProdcts:any;

  constructor(private productService: ProductService){  }

  getProducts()
  {
    this.products = this.productService.getProductDetails();
    console.log(this.products);    
  }

  ngOnInit()
  {
    this.productService.getProductsFromAPI().subscribe((data:any)=>
      {
        console.log(data.products);
        this.apiProdcts = data.products;
        console.log(this.apiProdcts);
      });
  }
}
