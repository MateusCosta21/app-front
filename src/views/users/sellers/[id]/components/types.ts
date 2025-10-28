export type WidgetType = {
  title: string;
  statistic: string;
};

export type ProductType = {
  id: string;
  name: string;
  img: string;
  variant: number;
  category: string;
  date: string;
  published: 'published' | 'pending' | 'draft';
};