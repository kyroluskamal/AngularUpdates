import { Injectable } from '@angular/core';
import { delay, of } from 'rxjs';
import { UserProfileDomainModel } from './user-profile.model';
import { rxResource } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private fakeApiCall() {
    return of<UserProfileDomainModel>({
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1234567890',
      address: {
        street: '123 Main St',
        city: 'Anytown',
        zip: '12345',
      },
      paymentMethod: {
        type: 'card',
        card: { cardNumber: '4111 1111 1111 1111' },
      },
    }).pipe(delay(1200));
  }
  profileResource = rxResource({
    stream: () => this.fakeApiCall(),
  });
}
