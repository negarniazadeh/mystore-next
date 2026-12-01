"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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

  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setIsDeleting(true);
    setError("");

    try {
      await deleteProduct(product.id);
      router.refresh();
    } catch {
      setError("حذف محصول با خطا مواجه شد. لطفاً دوباره تلاش کنید.");
      setIsDeleting(false);
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger
        aria-label={`حذف ${product.title}`}
        title="حذف محصول"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
      >
        <Trash2 size={16} />
      </AlertDialogTrigger>

      <AlertDialogContent dir="rtl">
        <AlertDialogHeader>
          <AlertDialogTitle>حذف محصول</AlertDialogTitle>

          <AlertDialogDescription>
            آیا از حذف محصول «{product.title}» مطمئن هستید؟ این عملیات قابل
            بازگشت نیست.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>انصراف</AlertDialogCancel>

          <AlertDialogAction
            onClick={handleDelete}
            disabled={isDeleting}
            className="!bg-[#b42318] !text-white hover:!bg-[#941b13]hover:bg-destructive/90"
          >
            {isDeleting ? "در حال حذف..." : "حذف محصول"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteProductsDialog;
