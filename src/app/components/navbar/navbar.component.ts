import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  cartItemCount: number = 0;
  isMenuOpen: boolean = false;
  searchQuery: string = '';

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.updateCartCount();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  navigateToHome(): void {
    this.router.navigate(['/home']);
    this.isMenuOpen = false;
  }

  navigateToProducts(): void {
    this.router.navigate(['/products']);
    this.isMenuOpen = false;
  }

  navigateToCategory(categoryId: number): void {
    this.router.navigate(['/products'], { queryParams: { category: categoryId } });
    this.isMenuOpen = false;
  }

  navigateToCart(): void {
    this.router.navigate(['/cart']);
    this.isMenuOpen = false;
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/products'], { queryParams: { search: this.searchQuery } });
      this.isMenuOpen = false;
    }
  }

  updateCartCount(): void {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    this.cartItemCount = cart.reduce((total: number, item: any) => total + item.quantity, 0);
  }
}
