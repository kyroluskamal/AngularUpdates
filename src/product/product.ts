import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  description: string;
};

const PRODUCTS: readonly Product[] = [
  {
    id: '123',
    name: 'Angular Hoodie',
    category: 'Merch',
    price: 48,
    stock: 14,
    rating: 4.8,
    description: 'A simple route-param example that opens directly from /product/123.',
  },
  {
    id: '102',
    name: 'Signal Patterns Course',
    category: 'Course',
    price: 120,
    stock: 8,
    rating: 4.9,
    description: 'Use this item to explain signal state, computed totals, and immutable updates.',
  },
  {
    id: '205',
    name: 'Reactive Forms Workshop',
    category: 'Workshop',
    price: 90,
    stock: 5,
    rating: 4.7,
    description: 'Pairs well with the profile page when teaching validation and form groups.',
  },
  {
    id: '310',
    name: 'Router Debug Checklist',
    category: 'Guide',
    price: 24,
    stock: 32,
    rating: 4.6,
    description: 'A small product used to demonstrate search, list rendering, and route changes.',
  },
];

const money = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
  style: 'currency',
  currency: 'USD',
});

type ProductStats = {
  label: string;
  value: string;
};

@Component({
  selector: 'app-product',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly routeProductId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? PRODUCTS[0].id)),
    { initialValue: PRODUCTS[0].id },
  );

  readonly products = signal<Product[]>([...PRODUCTS]);
  readonly search = signal('');

  readonly filteredProducts = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.products()
      .filter((product) =>
        [product.name, product.category, product.id].some((value) =>
          value.toLowerCase().includes(query),
        ),
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  });

  readonly categories = computed(() => [...new Set(this.products().map((p) => p.category))]);
  readonly prices = computed(() => this.products().map((p) => p.price));
  readonly chips = computed(() => ['All', ...this.categories()]);
  readonly lowestPrice = computed(() => Math.min(...this.prices()));

  readonly selectedProduct = computed(
    () =>
      this.products().find((product) => product.id === this.routeProductId()) ??
      this.filteredProducts()[0] ??
      this.products()[0],
  );

  readonly totalInventoryValue = computed(() =>
    this.products().reduce((sum, product) => sum + product.price * product.stock, 0),
  );

  readonly stats = computed<ProductStats[]>(() => [
    { label: 'Products', value: this.products().length.toString() },
    { label: 'Inventory value', value: money.format(this.totalInventoryValue()) },
    {
      label: 'Low stock',
      value: this.products().filter((product) => product.stock <= 8).length.toString(),
    },
  ]);

  updateSearch(value: string): void {
    this.search.set(value);
  }

  applyDiscount(): void {
    const selectedId = this.selectedProduct()?.id;
    if (!selectedId) {
      return;
    }

    this.products.update((items) =>
      items.map((item) =>
        item.id === selectedId ? { ...item, price: Math.max(Math.round(item.price * 0.9), 1) } : item,
      ),
    );
  }

  restockSelected(): void {
    const selectedId = this.selectedProduct()?.id;
    if (!selectedId) {
      return;
    }

    this.products.update((items) =>
      items.map((item) => (item.id === selectedId ? { ...item, stock: item.stock + 5 } : item)),
    );
  }
}
