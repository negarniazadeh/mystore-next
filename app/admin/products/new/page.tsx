import ProductForm from "@/components/admin/products/ProductsForm";

function NewProductPage() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold">افزودن محصول جدید</h2>

        <p className="mt-2 text-sm text-muted-foreground">
          اطلاعات محصول جدید را وارد کنید.
        </p>
      </div>

      <div className="mx-auto w-full max-w-4xl rounded-xl border bg-card p-6">
        <ProductForm />
      </div>
    </div>
  );
}

export default NewProductPage;
