"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Trash2 } from "lucide-react";

import { deleteProduct, type IProduct } from "@/services/productApi";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface DeleteProductsDialogProps {
  product: IProduct;
}

function DeleteProductsDialog({ product }: DeleteProductsDialogProps) {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Admin.deleteDialog");
  const direction = locale === "fa" ? "rtl" : "ltr";

  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setIsDeleting(true);
    setError("");

    try {
      await deleteProduct(product.id);
      router.refresh();
    } catch {
      setError(t("error"));
      setIsDeleting(false);
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger
        aria-label={t("triggerAria", { title: product.title })}
        title={t("title")}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
      >
        <Trash2 size={16} />
      </AlertDialogTrigger>

      <AlertDialogContent dir={direction}>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("title")}</AlertDialogTitle>

          <AlertDialogDescription>
            {t("description", { title: product.title })}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>
            {t("cancel")}
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={handleDelete}
            disabled={isDeleting}
            className="!bg-[#b42318] !text-white hover:!bg-[#941b13]hover:bg-destructive/90"
          >
            {isDeleting ? t("deleting") : t("confirm")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteProductsDialog;
