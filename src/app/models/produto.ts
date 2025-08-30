export interface Iproduto {
  id: number;
  title: string;
  description: string;
  price: number;
  images: string[];
  category: string;
}

export interface IRespostaProdutos {
  products: Iproduto[];
  total: number;
  skip: number;
  limit: number;
}
