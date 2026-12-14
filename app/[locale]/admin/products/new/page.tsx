import { useTranslations } from "next-intl";
import ProductsForm from "@/components/admin/products/ProductsForm";

function NewProductPage() {
  const t = useTranslations("Admin.products");

  return (
    <div className="min-w-0">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-xl font-bold sm:text-2xl">{t("newTitle")}</h2>

        <p className="mt-2 text-sm text-muted-foreground">
          {t("newSubtitle")}
        </p>
      </div>

      <div className="mx-auto w-full max-w-4xl rounded-xl border bg-card p-4 sm:p-6">
        <ProductsForm />
      </div>
    </div>
  );
}

export default NewProductPage;
