export interface Car {
  id: number;
  brand: string;
  color: string;
  name: string;
  type: string;
  transmission: string;
  description: string;
  price: number;
  modelYear: number;
  image?: File;
  returnedImage?: string;
  processedImg?: string; 
}
