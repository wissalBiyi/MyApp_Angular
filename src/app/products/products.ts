import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { NgFor, CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [NgFor, CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  products: any; // On pourrait mettre any[] pour être plus précis

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {

    this.productService.getAllProducts().subscribe({
      next: (resp: any) => {
        this.products = resp;
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  handleDelete(product: any): void {
    let v = confirm('Êtes-vous sûre de vouloir supprimer ?');
    if (v) {
      this.productService.deleteProduct(product).subscribe({
        next: (value: any) => {
          this.getAllProducts();
        },
        error: (err: any) => {
          console.log(err);
        }
      });
    }
  }
}
