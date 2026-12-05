export interface Address {
  street: string;
  city: string;
  zip: string;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  phone: string;
  address: Address;
}
export interface PaymentMethodDomainModel {
  paymentMethod:
    | { type: 'card'; card: { cardNumber: string } }
    | { type: 'bank'; bank: { accountNumber: string } };
}
export interface UserProfileDomainModel extends UserProfile, PaymentMethodDomainModel {}
export interface UserProfileFormModel extends UserProfile {
  paymentMethod: {
    type: string;
    card: { cardNumber: string };
    bank: { accountNumber: string };
  };
}
export const EMPTY_USER_PROFILE: UserProfileFormModel = {
  firstName: '',
  lastName: '',
  phone: '',
  address: {
    street: '',
    city: '',
    zip: '',
  },
  paymentMethod: {
    type: 'card',
    card: { cardNumber: '' },
    bank: { accountNumber: '' },
  },
};
