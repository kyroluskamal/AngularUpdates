import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NG_VALUE_ACCESSOR, ValidationErrors, Validator } from '@angular/forms';

@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: StarRatingComponent,
      multi: true
    }
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true
})
export class StarRatingComponent implements ControlValueAccessor, OnInit, Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    throw new Error('Method not implemented.');
  }
  registerOnValidatorChange?(fn: () => void): void {
    throw new Error('Method not implemented.');
  }
  @Input() maxStars: number = 5;
  @Input() readonly: boolean = false;

  rating: number = 0;
  stars: boolean[] = [];

  private onChange: (rating: number) => void = () => {};
  private onTouched: () => void = () => {};

  ngOnInit(): void {
    this.updateStars();
  }

  updateStars(): void {
    this.stars = Array(this.maxStars).fill(false).map((_, i) => i < this.rating);
  }

  setRating(rating: number): void {
    if (this.readonly) return;

    this.rating = rating;
    this.updateStars();
    this.onChange(this.rating);
  }

  onStarClick(rating: number): void {
    this.setRating(rating);
    this.onTouched();
  }

  onStarHover(rating: number): void {
    if (this.readonly) return;
    // This could be used for visual feedback when hovering
  }

  writeValue(value: number): void {
    if (value !== undefined && value !== null) {
      this.rating = value;
      this.updateStars();
    }
  }

  registerOnChange(fn: (rating: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    // Handle disabled state if needed
  }
}
