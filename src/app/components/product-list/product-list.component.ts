import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];
  categories: Category[] = [];
  filteredProducts: Product[] = [];

  loading: boolean = true;
  searchQuery: string = '';
  selectedCategory: number | null = null;

  currentPage: number = 1;
  itemsPerPage: number = 8;
  totalPages: number = 1;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
    this.checkQueryParams();
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (categories: Category[]) => {
        this.categories = categories;
      },
      error: (error: any) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (products: Product[]) => {
        this.products = products;
        this.filteredProducts = [...products];
        this.loading = false;
        this.calculatePagination();
      },
      error: (error: any) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }

  checkQueryParams(): void {
    this.route.queryParams.subscribe((params: any) => {

      if (params['search']) {
        this.searchQuery = params['search'];
        this.onSearch();
      }

      if (params['category']) {
        this.selectedCategory = +params['category'];
        this.filterByCategory(this.selectedCategory);
      }

    });
  }

  onSearch(): void {

    if (this.searchQuery.trim()) {

      this.filteredProducts = this.products.filter(product =>
        product.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(this.searchQuery.toLowerCase())
      );

    } else {

      this.filteredProducts = [...this.products];

    }

    this.currentPage = 1;

    this.calculatePagination();
  }

  filterByCategory(categoryId: number | null): void {

    this.selectedCategory = categoryId;

    if (categoryId) {

      this.filteredProducts = this.products.filter(
        product => product.categoryId === categoryId
      );

    } else {

      this.filteredProducts = [...this.products];

    }

    this.currentPage = 1;

    this.calculatePagination();
  }

  onCategoryChange(event: any): void {

    const categoryId =
      event.target.value ? +event.target.value : null;

    this.filterByCategory(categoryId);
  }

  navigateToProductDetails(productId: number): void {
    this.router.navigate(['/products', productId]);
  }

  addToCart(product: Product): void {

    const cart =
      JSON.parse(localStorage.getItem('cart') || '[]');

    const existingItem =
      cart.find((item: any) => item.id === product.id);

    if (existingItem) {

      existingItem.quantity += 1;

    } else {

      cart.push({
        ...product,
        quantity: 1
      });

    }

    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    );

    alert(`${product.name} added to cart!`);
  }

  calculatePagination(): void {
    this.totalPages = Math.ceil(
      this.filteredProducts.length / this.itemsPerPage
    );
  }

  changePage(page: number): void {

    if(page<1 || page>this.totalPages){
      return;
    }

    this.currentPage = page;

    window.scrollTo({
      top:0,
      behavior:'smooth'
    });
  }

  get paginatedProducts(): Product[] {

    const startIndex =
      (this.currentPage - 1) * this.itemsPerPage;

    const endIndex =
      startIndex + this.itemsPerPage;

    return this.filteredProducts.slice(
      startIndex,
      endIndex
    );
  }

  getPaginationArray(): number[] {

    const pages:number[]=[];

    for(let i=1;i<=this.totalPages;i++){

      pages.push(i);

    }

    return pages;
  }

  /* ADD THIS METHOD (missing in your code) */

  resetFilters(): void {

    this.searchQuery='';

    this.selectedCategory=null;

    this.filteredProducts=[...this.products];

    this.currentPage=1;

    this.calculatePagination();

  }

}