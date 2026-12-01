import { Suspense } from "react";
import Link from "next/link";

import { getProducts } from "@/services/productApi";
import ProductsTable from "@/components/admin/products/ProductsTable";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Pagination from "@/components/pagination";

interface AdminPageProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

async function ProductsContent({ searchParams }: AdminPageProps) {
  const { page } = await searchParams;

  const currentPage = Math.max(1, Number(page) || 1);

  const productsResponse = await getProducts(currentPage, 10);

  return (
    <div className="space-y-6">
      <ProductsTable products={productsResponse.data} />

      <Pagination
        currentPage={currentPage}
        totalPages={productsResponse.pages}
        prevPage={productsResponse.prev}
        nextPage={productsResponse.next}
        basePath="/admin/products"
      />
    </div>
  );
}

function ProductsLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  );
}

async function AdminPage({ searchParams }: AdminPageProps) {
  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">مدیریت محصولات</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            محصولات فروشگاه خود را مدیریت کنید.
          </p>
        </div>

        <Link href="/admin/products/new">
          <Button>افزودن محصول</Button>
        </Link>
      </div>

      <Suspense fallback={<ProductsLoading />}>
        <ProductsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

export default AdminPage;
