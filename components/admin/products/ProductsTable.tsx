import Image from "next/image";
import Link from "next/link";
import { Pencil } from "lucide-react";

import type { IProduct } from "@/services/productApi";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import DeleteProductsDialog from "./DeleteProductsDialog";
import { getPrimaryImage } from "@/helpers/getPrimaryImage";

interface ProductsTableProps {
  products: IProduct[];
}

function ProductsTable({ products }: ProductsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card text-card-foreground">
      <div className="border-b p-5">
        <h3 className="font-bold">لیست محصولات</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          محصولات ثبت‌شده در فروشگاه
        </p>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted hover:bg-muted">
              <TableHead className="text-right">محصول</TableHead>
              <TableHead className="text-right">شناسه</TableHead>
              <TableHead className="text-right">قیمت</TableHead>
              <TableHead className="text-right">وضعیت</TableHead>
              <TableHead className="text-right">عملیات</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {products.map((product) => {
              const primaryImage = getPrimaryImage(product.images);

              return (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {primaryImage ? (
                        <Image
                          src={primaryImage}
                          alt={product.title}
                          width={56}
                          height={56}
                          className="rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-muted text-xs text-muted-foreground">
                          بدون تصویر
                        </div>
                      )}

                      <span className="font-medium">{product.title}</span>
                    </div>
                  </TableCell>

                  <TableCell className="text-muted-foreground">
                    {product.id}
                  </TableCell>

                  <TableCell className="font-medium">
                    {product.price.toLocaleString("fa-IR")} تومان
                  </TableCell>

                  <TableCell>
                    <Badge variant="secondary">ثبت‌شده</Badge>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        aria-label={`ویرایش ${product.title}`}
                        title="ویرایش محصول"
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-orange/10 hover:text-orange"
                      >
                        <Pencil size={16} />
                      </Link>

                      <DeleteProductsDialog product={product} />
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}

            {products.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-32 text-center text-muted-foreground"
                >
                  هنوز محصولی ثبت نشده است.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default ProductsTable;
