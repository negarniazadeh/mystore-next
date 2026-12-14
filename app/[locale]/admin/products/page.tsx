import { Suspense } from "react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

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
  const t = await getTranslations("Admin.products");

  return (
    <div>
      <div className="mb-6 flex flex-col items-start gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold sm:text-2xl">{t("listTitle")}</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            {t("listSubtitle")}
          </p>
        </div>

        <Link href="/admin/products/new" className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto">{t("addProduct")}</Button>
        </Link>
      </div>

      <Suspense fallback={<ProductsLoading />}>
        <ProductsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

export default AdminPage;
