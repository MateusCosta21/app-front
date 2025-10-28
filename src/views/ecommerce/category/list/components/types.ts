export type WidgetsDataType = {
  img: string;
  title: string;
  background: string;
};

export type CategoryType = {
  id: string;
  img: string;
  categories: string;
  price: string;
  createBy: 'seller'| 'admin';
  stock: number;
};