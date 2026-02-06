
export interface PaymentMessage {
  id: string;
  type: 'notification';
  title: string;
  subtitle: string;
  amount: string;
  from: string;
  arrivalTime: string;
  remarksCount: string;
  remarksTotal: string;
  timestampSeparator?: string;
  customIcon?: string; // Base64 string for custom uploaded icon
}

export interface EditableTextProps {
  value: string;
  onSave: (newValue: string) => void;
  className?: string;
  type?: 'text' | 'number' | 'datetime';
  prefix?: string;
}
