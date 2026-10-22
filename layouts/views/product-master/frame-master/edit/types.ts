export interface FrameVariation {
  id: number;
  sNo: number;
  colourCode: string;
  size: string;
  dbl?: string;
  templeLength?: string;
  launchSeason?: string;
  photochromatic?: boolean;
  polarised?: boolean;
  lensColor?: string;
  frameFrontColour: string;
  templeColor?: string;
  sku: string;
  barcode: string;
  srp: string;
  buyingPriceLocation: string;
  buyingPrice: string;
  sellingPriceLocation: string;
  sellingPrice: string;
  images?: string[];
  status: boolean;
}

export interface EditFrameFormData {
  brand: string;
  modelNo: string;
  rimType: string;
  rimShape: string;
  templeMaterial: string;
  frontMaterial: string;
  category: "Optical Frame" | "Sunglasses";
  rxAble: boolean;
  clipOn: boolean;
  gender: string;
  hsnCode: string;
  tax: string;
  captureSerialNo: "Yes" | "No";
  variations: FrameVariation[];
}
