export interface Purpose {
  id: string;
  key: string;
  icon: string;
}

export interface Language {
  code: string;
  name: string;
  flag: string;
}

export interface TransactionDetails {
  amount: string;
  receiver: string;
  selectedPurpose: string | null;
}