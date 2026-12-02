const API_URL = "http://localhost:3001/products";

export interface IProductImage {
  url: string;
  publicId?: string;
  isPrimary: boolean;
}
export interface IProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  images: IProductImage[];
}
export interface IProductsResponse {
  first: number;
  prev: number | null;
  next: number | null;
  last: number;
  pages: number;
  items: number;
  data: IProduct[];
}
interface ProductFilters {
  search?: string;
  minPrice?: number;
  maxPrice?: number;
}

export async function getProducts(
  page: number = 1,
  perPage: number = 4,
  filters: ProductFilters = {},
): Promise<IProductsResponse> {
  const params = new URLSearchParams();
  params.set("_page", String(page));
  params.set("_per_page", String(perPage));
  if (filters.search?.trim()) {
    params.set("title:contains", filters.search.trim());
  }
  if (filters.minPrice !== undefined) {
    params.set("price:gte", String(filters.minPrice));
  }
  if (filters.maxPrice !== undefined) {
    params.set("price:lte", String(filters.maxPrice));
  }
  const res = await fetch(`${API_URL}?${params.toString()}`);
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  return res.json();
}

export async function getProductById(id: number): Promise<IProduct | null> {
  const res = await fetch(`${API_URL}/${id}`);
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }
  return res.json();
}

export type CreateProductInput = Omit<IProduct, "id">;

export type UpdateProductInput = Partial<CreateProductInput>;

export async function createProduct(
  product: CreateProductInput,
): Promise<IProduct> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!res.ok) {
    throw new Error("Failed to create product");
  }

  return res.json();
}

export async function updateProduct(
  id: number,
  product: UpdateProductInput,
): Promise<IProduct> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!res.ok) {
    throw new Error("Failed to update product");
  }

  return res.json();
}

export async function deleteProduct(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete product");
  }
}
