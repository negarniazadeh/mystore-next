import ProductsTable from "@/components/admin/ProductsTable";
import { getProducts } from "@/services/productApi";

async function AdminPage() {
  const productsResponse = await getProducts(1, 10);

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[#39291d]">مدیریت محصولات</h2>

        <p className="text-sm text-[#9b8875] mt-2">
          محصولات فروشگاه خود را مدیریت کنید.
        </p>
      </div>

      <ProductsTable products={productsResponse.data} />
    </div>
  );
}

export default AdminPage;
