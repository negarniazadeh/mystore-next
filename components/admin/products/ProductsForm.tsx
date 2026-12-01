"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  createProduct,
  updateProduct,
  type IProduct,
  type CreateProductInput,
} from "@/services/productApi";
import ProductPriceInput from "./ProductPriceInput";

interface ProductFormProps {
  initialData?: IProduct;
}

function ProductForm({ initialData }: ProductFormProps) {
  const router = useRouter();

  const isEditMode = Boolean(initialData);

  const [formData, setFormData] = useState<CreateProductInput>({
    title: initialData?.title ?? "",
    description: initialData?.description ?? "",
    price: initialData?.price ?? 0,
    image: initialData?.image ?? "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setIsLoading(true);
    setError("");

    try {
      if (initialData) {
        await updateProduct(initialData.id, formData);
      } else {
        await createProduct(formData);
      }

      router.push("/admin/products");
      router.refresh();
    } catch {
      setError("ثبت اطلاعات محصول با خطا مواجه شد.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="title" className="text-sm font-medium">
          عنوان محصول
        </label>

        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full rounded-lg border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring"
          placeholder="عنوان محصول را وارد کنید"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-medium">
          توضیحات محصول
        </label>

        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows={5}
          className="w-full resize-y rounded-lg border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring"
          placeholder="توضیحات محصول را وارد کنید"
        />
      </div>

      <div className="space-y-2">
        <ProductPriceInput
          id="price"
          name="price"
          label="قیمت محصول (تومان)"
          value={formData.price}
          onChange={(value) =>
            setFormData((prev) => ({
              ...prev,
              price: value,
            }))
          }
          placeholder="قیمت محصول را وارد کنید"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="image" className="text-sm font-medium">
          آدرس تصویر محصول
        </label>

        <input
          id="image"
          name="image"
          type="text"
          value={formData.image}
          onChange={handleChange}
          required
          className="w-full rounded-lg border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring"
          placeholder="/images/product.jpg"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="rounded-lg bg-primary px-6 py-2.5 text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading
          ? "در حال ذخیره..."
          : isEditMode
            ? "ذخیره تغییرات"
            : "ثبت محصول"}
      </button>
    </form>
  );
}

export default ProductForm;
