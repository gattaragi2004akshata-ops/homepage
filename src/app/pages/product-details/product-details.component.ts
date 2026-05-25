import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  product!: Product;
  loading: boolean = true;
  quantity: number = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) { }

  ngOnInit(): void {
    this.loadProductDetails();
  }

  loadProductDetails(): void {
    const productId = +this.route.snapshot.paramMap.get('id')!;
    this.productService.getProductById(productId).subscribe({
      next: (product: Product) => {
        this.product = product;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading product details:', error);
        this.loading = false;
        this.router.navigate(['/products']);
      }
    });
  }

  increaseQuantity(): void {
    this.quantity++;
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find((item: any) => item.id === this.product.id);
    
    if (existingItem) {
      existingItem.quantity += this.quantity;
    } else {
      cart.push({ ...this.product, quantity: this.quantity });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${this.quantity} x ${this.product.name} added to cart!`);
    this.quantity = 1;
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  onImageError(event: any): void {
    event.target.src = 'assets/images/placeholder.jpg';
  }
}
