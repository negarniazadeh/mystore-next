"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";

import {
  createProduct,
  updateProduct,
  type IProduct,
  type IProductImage,
  type CreateProductInput,
} from "@/services/productApi";

import ProductPriceInput from "./ProductPriceInput";

interface ProductFormProps {
  initialData?: IProduct;
}

function ProductsForm({ initialData }: ProductFormProps) {
  const router = useRouter();

  const isEditMode = Boolean(initialData);

  // اطلاعات محصول
  const [formData, setFormData] = useState<CreateProductInput>({
    title: initialData?.title ?? "",
    description: initialData?.description ?? "",
    price: initialData?.price ?? 0,
    images: initialData?.images ?? [],
  });

  // تصاویر آپلودشده در همین جلسه
  const uploadedImagesRef = useRef<IProductImage[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [isUploadingImages, setIsUploadingImages] = useState(false);

  const [error, setError] = useState("");
  const [imageError, setImageError] = useState("");

  // مدیریت تغییر فیلدهای متنی
  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  }

  // انتخاب و آپلود تصاویر
  async function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);

    // امکان انتخاب دوباره همان فایل
    e.target.value = "";

    if (files.length === 0) return;

    setIsUploadingImages(true);
    setImageError("");

    try {
      const uploadResults = await Promise.allSettled(
        files.map(async (file): Promise<IProductImage> => {
          const uploadData = new FormData();
          uploadData.append("file", file);

          const response = await fetch("/api/upload", {
            method: "POST",
            body: uploadData,
          });

          const responseText = await response.text();

          let result: {
            url?: string;
            publicId?: string;
            message?: string;
          };

          try {
            result = JSON.parse(responseText);
          } catch {
            throw new Error("پاسخ سرور معتبر نیست.");
          }

          if (!response.ok) {
            throw new Error(result.message || "آپلود تصویر ناموفق بود.");
          }

          if (!result.url || !result.publicId) {
            throw new Error("اطلاعات تصویر کامل دریافت نشد.");
          }

          return {
            url: result.url,
            publicId: result.publicId,
            isPrimary: false,
          };
        }),
      );

      // تصاویر موفق
      const uploadedImages = uploadResults.flatMap((result) =>
        result.status === "fulfilled" ? [result.value] : [],
      );

      if (uploadedImages.length > 0) {
        // نگهداری تصاویر آپلودشده در همین جلسه
        uploadedImagesRef.current.push(...uploadedImages);

        setFormData((prev) => {
          const images = [...prev.images, ...uploadedImages];

          const hasPrimaryImage = images.some((image) => image.isPrimary);

          return {
            ...prev,
            images: images.map((image, index) => ({
              ...image,
              isPrimary: hasPrimaryImage ? image.isPrimary : index === 0,
            })),
          };
        });
      }

      // بررسی تصاویر ناموفق
      const failedResults = uploadResults.filter(
        (result) => result.status === "rejected",
      );

      if (failedResults.length > 0) {
        const firstError = failedResults[0].reason;

        setImageError(
          `${failedResults.length} تصویر از ${files.length} تصویر آپلود نشد. ${
            firstError instanceof Error
              ? firstError.message
              : "لطفاً دوباره تلاش کنید."
          }`,
        );
      }
    } catch {
      setImageError("آپلود تصاویر با خطا مواجه شد.");
    } finally {
      setIsUploadingImages(false);
    }
  }

  // حذف تصویر از گالری فرم
  function handleRemoveImage(index: number) {
    setFormData((prev) => {
      const updatedImages = prev.images.filter(
        (_, imageIndex) => imageIndex !== index,
      );

      const hasPrimaryImage = updatedImages.some((image) => image.isPrimary);

      return {
        ...prev,
        images: updatedImages.map((image, imageIndex) => ({
          ...image,
          isPrimary: hasPrimaryImage ? image.isPrimary : imageIndex === 0,
        })),
      };
    });
  }

  // انتخاب تصویر اصلی
  function handleSetPrimaryImage(index: number) {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.map((image, imageIndex) => ({
        ...image,
        isPrimary: imageIndex === index,
      })),
    }));
  }

  // ثبت محصول و حذف تصاویر قدیمی از Cloudinary
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setImageError("");

    if (isUploadingImages) {
      setImageError("لطفاً صبر کنید تا آپلود تصاویر تمام شود.");
      return;
    }

    if (formData.images.length === 0) {
      setImageError("حداقل یک تصویر برای محصول انتخاب کنید.");
      return;
    }

    setIsLoading(true);

    let productSaved = false;

    try {
      // مرحله اول: ذخیره محصول در JSON Server
      if (initialData) {
        await updateProduct(initialData.id, formData);
      } else {
        await createProduct(formData);
      }

      productSaved = true;

      // شناسه تصاویر باقی‌مانده در فرم
      const currentPublicIds = new Set(
        formData.images
          .map((image) => image.publicId)
          .filter((id): id is string => Boolean(id)),
      );

      // ترکیب تصاویر اولیه و تصاویر آپلودشده در همین جلسه
      const allManagedImages = [
        ...(initialData?.images ?? []),
        ...uploadedImagesRef.current,
      ];

      // پیدا کردن تصاویر حذف‌شده
      const removedPublicIds = [
        ...new Set(
          allManagedImages
            .filter(
              (image) =>
                image.publicId && !currentPublicIds.has(image.publicId),
            )
            .map((image) => image.publicId!),
        ),
      ];

      console.log("Images to delete:", removedPublicIds);

      // مرحله دوم: حذف تصاویر از Cloudinary
      if (removedPublicIds.length > 0) {
        const response = await fetch("/api/upload", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            publicIds: removedPublicIds,
          }),
        });

        const result = await response.json();

        console.log("Cloudinary delete response:", result);

        if (!response.ok) {
          throw new Error(result.message || "حذف تصاویر قدیمی ناموفق بود.");
        }

        // بررسی نتیجه واقعی حذف
        const failedIds = removedPublicIds.filter(
          (id) => result.deleted?.[id] !== "deleted",
        );

        if (failedIds.length > 0) {
          throw new Error("بعضی از تصاویر از Cloudinary حذف نشدند.");
        }
      }

      // پایان موفقیت‌آمیز
      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      if (productSaved) {
        setError(
          error instanceof Error
            ? `محصول ذخیره شد، اما ${error.message}`
            : "محصول ذخیره شد، اما حذف تصاویر ناموفق بود.",
        );
      } else {
        setError(
          error instanceof Error
            ? error.message
            : "ثبت اطلاعات محصول با خطا مواجه شد.",
        );
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* عنوان محصول */}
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

      {/* توضیحات محصول */}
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

      {/* قیمت محصول */}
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

      {/* تصاویر محصول */}
      <div className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="images" className="text-sm font-medium">
            تصاویر محصول
          </label>

          <input
            id="images"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handleImageChange}
            disabled={isUploadingImages}
            className="block w-full cursor-pointer rounded-lg border bg-background p-3 text-sm file:ml-4 file:rounded-md file:border-0 file:bg-primary file:px-4 file:py-2 file:text-primary-foreground"
          />

          <p className="text-xs text-muted-foreground">
            فرمت‌های مجاز: JPG، PNG و WEBP. حداکثر حجم هر تصویر ۵ مگابایت است.
          </p>
        </div>

        {/* وضعیت آپلود */}
        {isUploadingImages && (
          <p className="text-sm text-orange">در حال آپلود تصاویر...</p>
        )}

        {/* خطای تصاویر */}
        {imageError && (
          <p role="alert" className="text-sm text-destructive">
            {imageError}
          </p>
        )}

        {/* پیش‌نمایش گالری */}
        {formData.images.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {formData.images.map((image, index) => (
              <div key={image.publicId ?? image.url} className="space-y-2">
                <div className="relative overflow-hidden rounded-lg border bg-background">
                  <img
                    src={image.url}
                    alt={`تصویر محصول ${index + 1}`}
                    className="h-36 w-full object-contain"
                  />

                  {image.isPrimary && (
                    <span className="absolute right-2 top-2 rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground">
                      تصویر اصلی
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  {!image.isPrimary && (
                    <button
                      type="button"
                      onClick={() => handleSetPrimaryImage(index)}
                      className="text-xs text-orange hover:underline"
                    >
                      انتخاب تصویر اصلی
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="text-xs text-destructive hover:underline"
                  >
                    حذف تصویر
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* خطای ثبت محصول */}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      {/* دکمه ثبت */}
      <button
        type="submit"
        disabled={isLoading || isUploadingImages}
        className="rounded-lg bg-primary px-6 py-2.5 text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isUploadingImages
          ? "در حال آپلود تصاویر..."
          : isLoading
            ? "در حال ذخیره..."
            : isEditMode
              ? "ذخیره تغییرات"
              : "ثبت محصول"}
      </button>
    </form>
  );
}

export default ProductsForm;
