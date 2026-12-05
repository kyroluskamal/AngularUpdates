import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  EMPTY_USER_PROFILE,
  PaymentMethodDomainModel,
  UserProfileFormModel,
} from './user-profile.model';
import { form, FormField, submit } from '@angular/forms/signals';
import { ProfileService } from './profile-service';

@Component({
  selector: 'app-profile',
  imports: [JsonPipe, FormField],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileComponent {
  readonly profileService = inject(ProfileService);
  readonly profileModel = linkedSignal({
    source: () => this.profileService.profileResource.value(),
    computation: (dm) =>
      dm
        ? {
            ...dm,
            paymentMethod: {
              type: dm.paymentMethod.type,
              card: {
                cardNumber:
                  dm.paymentMethod.type === 'card' ? dm.paymentMethod.card.cardNumber : '',
              },
              bank: {
                accountNumber:
                  dm.paymentMethod.type === 'bank' ? dm.paymentMethod.bank.accountNumber : '',
              },
            },
          }
        : EMPTY_USER_PROFILE,
  });

  readonly profileForm = form(this.profileModel);

  onSubmit(): void {
    if (this.profileForm().invalid()) {
      this.profileForm().markAsTouched();
      return;
    }
    let formValue = this.profileForm().value();
    const paymentType = formValue.paymentMethod.type;
    let paymentMethod: PaymentMethodDomainModel['paymentMethod'] = {
      type: 'card',
      card: { cardNumber: '' },
    };
    if (paymentType === 'card') {
      paymentMethod = {
        type: 'card',
        card: { cardNumber: formValue.paymentMethod.card.cardNumber },
      };
    } else if (paymentType === 'bank') {
      paymentMethod = {
        type: 'bank',
        bank: { accountNumber: formValue.paymentMethod.bank.accountNumber },
      };
    }
    this.profileService.profileResource.update(() => {
      return {
        ...formValue,
        paymentMethod: paymentMethod,
      };
    });
  }
  FillModel() {
    this.profileModel.set({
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
        bank: { accountNumber: '123456789' },
      },
    });
  }
}
