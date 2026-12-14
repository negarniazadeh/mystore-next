"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

import {
  createProduct,
  updateProduct,
  type IProduct,
  type IProductImage,
  type CreateProductInput,
} from "@/services/productApi";

import ProductPriceInput from "./ProductPriceInput";

const UPLOAD_ERROR_CODES = [
  "NO_FILE",
  "INVALID_TYPE",
  "TOO_LARGE",
  "UPLOAD_FAILED",
  "INVALID_PUBLIC_IDS",
  "DELETE_FAILED",
] as const;

type UploadErrorCode = (typeof UPLOAD_ERROR_CODES)[number];

function isUploadErrorCode(value: string | undefined): value is UploadErrorCode {
  return (
    value !== undefined &&
    (UPLOAD_ERROR_CODES as readonly string[]).includes(value)
  );
}

class LocalizedError extends Error {}

class ImageUploadError extends LocalizedError {
  constructor(
    readonly code: string | undefined,
    message: string,
  ) {
    super(message);
  }
}

interface ProductFormProps {
  initialData?: IProduct;
}

function ProductsForm({ initialData }: ProductFormProps) {
  const router = useRouter();
  const t = useTranslations("Admin.form");
  const tErrors = useTranslations("Admin.uploadErrors");

  const isEditMode = Boolean(initialData);

  const [formData, setFormData] = useState<CreateProductInput>({
    title: initialData?.title ?? "",
    description: initialData?.description ?? "",
    price: initialData?.price ?? 0,
    images: initialData?.images ?? [],
  });

  const uploadedImagesRef = useRef<IProductImage[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [isUploadingImages, setIsUploadingImages] = useState(false);

  const [error, setError] = useState("");
  const [imageError, setImageError] = useState("");

  function translateUploadError(code: string | undefined) {
    return isUploadErrorCode(code) ? tErrors(code) : t("tryAgain");
  }

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  }

  async function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);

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
            code?: string;
          };

          try {
            result = JSON.parse(responseText);
          } catch {
            throw new LocalizedError(t("invalidResponse"));
          }

          if (!response.ok) {
            throw new ImageUploadError(
              result.code,
              result.message ?? t("uploadFailed"),
            );
          }

          if (!result.url || !result.publicId) {
            throw new LocalizedError(t("incompleteImage"));
          }

          return {
            url: result.url,
            publicId: result.publicId,
            isPrimary: false,
          };
        }),
      );

      const uploadedImages = uploadResults.flatMap((result) =>
        result.status === "fulfilled" ? [result.value] : [],
      );

      if (uploadedImages.length > 0) {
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

      const failedResults = uploadResults.filter(
        (result) => result.status === "rejected",
      );

      if (failedResults.length > 0) {
        const firstError = failedResults[0].reason;

        const reason =
          firstError instanceof ImageUploadError
            ? translateUploadError(firstError.code)
            : firstError instanceof LocalizedError
              ? firstError.message
              : t("tryAgain");

        setImageError(
          t("uploadPartial", {
            failed: failedResults.length,
            total: files.length,
            reason,
          }),
        );
      }
    } catch {
      setImageError(t("uploadFailed"));
    } finally {
      setIsUploadingImages(false);
    }
  }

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

  function handleSetPrimaryImage(index: number) {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.map((image, imageIndex) => ({
        ...image,
        isPrimary: imageIndex === index,
      })),
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setImageError("");

    if (isUploadingImages) {
      setImageError(t("waitForUpload"));
      return;
    }

    if (formData.images.length === 0) {
      setImageError(t("minImage"));
      return;
    }

    setIsLoading(true);

    try {
      if (initialData) {
        await updateProduct(initialData.id, formData);
      } else {
        await createProduct(formData);
      }
    } catch {
      setError(t("saveFailed"));
      setIsLoading(false);
      return;
    }

    try {
      const currentPublicIds = new Set(
        formData.images
          .map((image) => image.publicId)
          .filter((id): id is string => Boolean(id)),
      );

      const allManagedImages = [
        ...(initialData?.images ?? []),
        ...uploadedImagesRef.current,
      ];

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

        const result: {
          message?: string;
          code?: string;
          deleted?: Record<string, string>;
        } = await response.json();

        if (!response.ok) {
          throw new LocalizedError(
            isUploadErrorCode(result.code)
              ? tErrors(result.code)
              : t("oldImageDeleteFailed"),
          );
        }

        const failedIds = removedPublicIds.filter(
          (id) => result.deleted?.[id] !== "deleted",
        );

        if (failedIds.length > 0) {
          throw new LocalizedError(t("cloudinaryDeletePartial"));
        }
      }

      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      setError(
        t("savedBut", {
          error:
            error instanceof LocalizedError
              ? error.message
              : t("savedButImages"),
        }),
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
      {/* Product title */}
      <div className="space-y-2">
        <label htmlFor="title" className="text-sm font-medium">
          {t("titleLabel")}
        </label>

        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full min-w-0 rounded-lg border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring"
          placeholder={t("titlePlaceholder")}
        />
      </div>

      {/* Product description */}
      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-medium">
          {t("descriptionLabel")}
        </label>

        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows={5}
          className="w-full min-w-0 resize-y rounded-lg border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring"
          placeholder={t("descriptionPlaceholder")}
        />
      </div>

      {/* Product price */}
      <div className="space-y-2">
        <ProductPriceInput
          id="price"
          name="price"
          label={t("priceLabel")}
          value={formData.price}
          onChange={(value) =>
            setFormData((prev) => ({
              ...prev,
              price: value,
            }))
          }
          placeholder={t("pricePlaceholder")}
        />
      </div>

      {/* Product images */}
      <div className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="images" className="text-sm font-medium">
            {t("imagesLabel")}
          </label>

          <input
            id="images"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handleImageChange}
            disabled={isUploadingImages}
            className="block w-full min-w-0 cursor-pointer rounded-lg border bg-background p-2 text-sm file:me-2 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-2 file:text-primary-foreground sm:p-3 sm:file:me-4 sm:file:px-4"
          />

          <p className="text-xs leading-6 text-muted-foreground">
            {t("imagesHelp")}
          </p>
        </div>

        {/* Upload status */}
        {isUploadingImages && (
          <p className="text-sm text-orange">{t("uploading")}</p>
        )}

        {/* Image errors */}
        {imageError && (
          <p role="alert" className="text-sm text-destructive">
            {imageError}
          </p>
        )}

        {/* Gallery preview */}
        {formData.images.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {formData.images.map((image, index) => (
              <div
                key={image.publicId ?? image.url}
                className="min-w-0 space-y-2"
              >
                <div className="relative overflow-hidden rounded-lg border bg-background">
                  <img
                    src={image.url}
                    alt={t("imageAlt", { index: index + 1 })}
                    className="h-40 w-full object-contain sm:h-36"
                  />

                  {image.isPrimary && (
                    <span className="absolute end-2 top-2 rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground">
                      {t("primaryBadge")}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  {!image.isPrimary && (
                    <button
                      type="button"
                      onClick={() => handleSetPrimaryImage(index)}
                      className="text-xs text-orange hover:underline"
                    >
                      {t("setPrimary")}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="text-xs text-destructive hover:underline"
                  >
                    {t("removeImage")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Submit error */}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={isLoading || isUploadingImages}
        className="w-full rounded-lg bg-primary px-6 py-3 text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {isUploadingImages
          ? t("uploading")
          : isLoading
            ? t("saving")
            : isEditMode
              ? t("save")
              : t("submit")}
      </button>
    </form>
  );
}

export default ProductsForm;
