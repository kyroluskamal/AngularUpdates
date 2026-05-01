import { HttpClient } from '@angular/common/http';
import { CurrencyPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, finalize, of } from 'rxjs';

type Product = {
  id?: string;
  name: string;
  price?: number;
};

@Component({
  selector: 'app-product',
  imports: [CurrencyPipe],
  templateUrl: './product.html',
  styleUrl: './product.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductComponent {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  readonly products = signal<Product[]>([]);
  readonly search = signal('');
  readonly loading = signal(false);
  readonly error = signal('');

  readonly filteredProducts = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.products()
      .filter((product) => product?.name?.toLowerCase().includes(query))
      .sort((a, b) => (a?.name || '').localeCompare(b?.name || ''));
  });

  readonly totalPrice = computed(() =>
    this.filteredProducts().reduce(
      (sum, product) => sum + (product?.price ?? 0),
      0,
    ),
  );

  constructor() {
    this.loadProducts();
  }

  updateSearch(value: string): void {
    this.search.set(value);
  }

  randomDiscount(): void {
    const items = this.products();
    if (!items.length) return;

    const index = Math.floor(Math.random() * items.length);
    const updated = items.map((item, idx) =>
      idx === index
        ? { ...item, price: Math.max((item?.price ?? 0) - 1, 0) }
        : item,
    );
    this.products.set(updated);
  }

  private loadProducts(): void {
    this.loading.set(true);

    this.http
      .get<Product[]>('/api/products')
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        catchError(() => {
          this.error.set('Failed to load products');
          return of<Product[]>([]);
        }),
        finalize(() => this.loading.set(false)),
      )
      .subscribe((data) => {
        this.error.set('');
        this.products.set(data ?? []);
      });
  }
}
