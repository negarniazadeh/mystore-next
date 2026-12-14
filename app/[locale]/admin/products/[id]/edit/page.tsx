import { Suspense } from "react";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";

import { getProductById } from "@/services/productApi";
import ProductsForm from "@/components/admin/products/ProductsForm";
import { Skeleton } from "@/components/ui/skeleton";

interface EditProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function EditProductContent({ params }: EditProductPageProps) {
  const { id } = await params;

  if (!id.trim()) {
    notFound();
  }

  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-4xl rounded-xl border bg-card p-6">
      <ProductsForm initialData={product} />
    </div>
  );
}

function EditProductLoading() {
  return (
    <div className="max-w-2xl space-y-5 rounded-xl border bg-card p-6">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
    </div>
  );
}

function EditProductPage({ params }: EditProductPageProps) {
  const t = useTranslations("Admin.products");

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold">{t("editTitle")}</h2>

        <p className="mt-2 text-sm text-muted-foreground">
          {t("editSubtitle")}
        </p>
      </div>

      <Suspense fallback={<EditProductLoading />}>
        <EditProductContent params={params} />
      </Suspense>
    </div>
  );
}

export default EditProductPage;
