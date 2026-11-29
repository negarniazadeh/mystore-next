import Image from "next/image";
import { IProduct } from "@/services/productApi";

interface ProductsTableProps {
  products: IProduct[];
}

function ProductsTable({ products }: ProductsTableProps) {
  return (
    <div className="bg-white rounded-xl border border-[#eee5d9] overflow-hidden">
      <div className="p-5 border-b border-[#eee5d9]">
        <h3 className="font-bold text-[#39291d]">لیست محصولات</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right">
          <thead className="bg-[#f8f3ea] text-[#9b8875] text-sm">
            <tr>
              <th className="p-4 font-medium">محصول</th>
              <th className="p-4 font-medium">شناسه</th>
              <th className="p-4 font-medium">قیمت</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-t border-[#eee5d9] text-[#39291d]"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <Image
                      src={product.image}
                      alt={product.title}
                      width={56}
                      height={56}
                      className="rounded-lg object-cover"
                    />

                    <span className="font-medium">{product.title}</span>
                  </div>
                </td>

                <td className="p-4 text-sm text-[#9b8875]">{product.id}</td>

                <td className="p-4 font-medium">
                  {product.price.toLocaleString("fa-IR")} تومان
                </td>
              </tr>
            ))}

            {products.length === 0 && (
              <tr>
                <td colSpan={3} className="p-8 text-center text-[#9b8875]">
                  هنوز محصولی ثبت نشده است.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductsTable;
