// Fix: Replaced incorrect component code with the correct type definitions for the application. This resolves multiple import errors across the project.
export interface PerformanceSpec {
  value: string;
  label: string;
}

export interface TrimOption {
  id: string;
  name: string;
  drive: string;
  price: number;
  financePerMonth: number;
  specs: PerformanceSpec[];
}

export interface PaintOption {
  id: string;
  name: string;
  price: number;
  colorCode: string;
}

export interface WheelOption {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

export interface InteriorOption {
  id: string;
  name: string;
  price: number;
}

export interface AccessoryOption {
  id: string;
  name: string;
  price: number;
}

export interface ChargingOption {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

export interface AccessoryPackOption {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
}