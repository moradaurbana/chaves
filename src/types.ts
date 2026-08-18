export interface KeyItem {
  id: string;
  description: string;
  quantity: number;
}

export type PropertyType = 'Residencial' | 'Comercial' | 'Industrial' | 'Terreno' | 'Outro';

export interface TermData {
  locadorName: string;
  locadorCpf: string;
  locatarioName: string;
  locatarioCpf: string;
  address: string;
  propertyType: PropertyType;
  propertyTypeOther?: string;
  deliveryDate: string;
  deliveryTime: string;
  corretorName: string;
  items: KeyItem[];
}
