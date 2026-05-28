export interface TenureOption {
  months: number;
  interestRate: number; // monthly interest rate in percentage (e.g. 0 for 0% EMI)
  processingFee: number; // flat processing fee in PKR
  oneTimeSurchargePercent?: number; // one-time bank conversion fee
}

export interface BankPlan {
  id: string;
  name: string;
  logo: string;
  minAmount: number;
  maxAmount: number;
  tenures: TenureOption[];
  cardTypes: string[]; // ['Visa', 'Mastercard', 'UnionPay']
}

export interface Product {
  id: string;
  name: string;
  category: 'smartphones' | 'audio' | 'laptops' | 'wearables';
  brand: string;
  price: number;
  originalPrice: number;
  image: string;
  imageBack?: string;
  specs: Record<string, string>;
  isPtaApproved?: boolean;
  warranty: string;
  stock: number;
  isPopular?: boolean;
}

export type PaymentMethodType = 'credit_card_qist' | 'mobile_wallet' | 'cash_on_delivery';

export interface CheckoutDetails {
  fullName: string;
  email: string;
  phone: string;
  cnic?: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  paymentMethod: PaymentMethodType;
  selectedBankId?: string;
  selectedTenureMonths?: number;
  selectedWalletType?: 'easypaisa' | 'nayapay' | 'jazzcash';
  walletAccountNumber?: string;
  isCustomWalletPlan?: boolean;
  walletMonths?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface PastOrder {
  orderId: string;
  date: string;
  product: Product;
  details: CheckoutDetails;
  totals: {
    principal: number;
    loanAmount: number;
    markupAmount: number;
    procFee: number;
    monthlyQist: number;
    totalPayableToBank: number;
    totalOrderCost: number;
    initialDown: number;
  };
  expectedDelivery: string;
  status: 'pending' | 'shipped' | 'delivered';
}

