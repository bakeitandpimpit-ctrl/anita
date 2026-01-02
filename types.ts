
export enum Unit {
  KG = 'kg',
  G = 'g',
  UNIT = 'un'
}

export interface Ingredient {
  id: string;
  name: string;
  unit: Unit;
  cost: number; // Cost per 1 unit/kg/g
}

export interface RecipeIngredient {
  ingredientId: string;
  quantity: number;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: RecipeIngredient[];
}

export interface Consumable {
  id: string;
  name: string;
  cost: number;
}

export interface CakeBaseItem {
  id: string;
  name: string;
}

export interface Client {
  id: string;
  name: string;
  socialHandle: string; // Formerly Address
  phone: string;
}

export enum PaymentStatus {
  PENDING = 'Pendente',
  PAID = 'Pago'
}

export enum ProductionStatus {
  PENDING = 'Pendente',
  CONFIRMED = 'Confirmado',
  IN_PRODUCTION = 'Em Produção',
  COMPLETED = 'Concluído'
}

export enum OrderItemType {
  UNIT = 'Unitário',
  CUSTOM_CAKE = 'Bolo Personalizado'
}

export interface OrderItem {
  id: string;
  type: OrderItemType;
  recipeId?: string;
  quantity: number;
  mass?: string;
  filling?: string;
  covering?: string;
  notes?: string;
  servingSize?: number;
  cost: number;
  price: number;
}

export interface Order {
  id: string;
  clientId: string;
  deliveryDate: string;
  description: string;
  items: OrderItem[];
  consumables: { id: string, quantity: number }[];
  laborHours: number;
  laborRate: number;
  totalCost: number;
  suggestedPrice: number;
  finalPrice: number;
  signalValue: number;
  paymentStatus: PaymentStatus;
  productionStatus: ProductionStatus;
  photo?: string;
  createdAt: string;
}

export interface AppSettings {
  defaultLaborRate: number;
  defaultMarkup: number; // e.g., 2.0 for 100%
}
