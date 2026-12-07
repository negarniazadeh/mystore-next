import { IProduct } from "@/services/productApi";
import ProductItem from "./ProductItem";

interface ProductsListProps {
  products: IProduct[];
}

function ProductsList({ products }: ProductsListProps) {
  if (products.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-brown">
        محصولی برای نمایش وجود ندارد.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 group-data-[filter-open=true]/store-layout:md:grid-cols-1 group-data-[filter-open=true]/store-layout:lg:grid-cols-2">
      {products.map((product) => (
        <ProductItem key={product.id} {...product} />
      ))}
    </div>
  );
}

export default ProductsList;
