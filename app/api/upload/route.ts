import { NextResponse } from "next/server";
import type { UploadApiResponse } from "cloudinary";
import cloudinary from "@/lib/cloudinary";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const file = formData.get("file");

    // بررسی وجود فایل
    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: "فایلی ارسال نشده است.", code: "NO_FILE" },
        { status: 400 },
      );
    }

    // بررسی فرمت فایل
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { message: "فرمت تصویر معتبر نیست.", code: "INVALID_TYPE" },
        { status: 400 },
      );
    }

    // بررسی حجم فایل
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          message: "حجم تصویر نباید بیشتر از ۵ مگابایت باشد.",
          code: "TOO_LARGE",
        },
        { status: 400 },
      );
    }

    // تبدیل فایل به Buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // آپلود تصویر در Cloudinary
    const result = await new Promise<UploadApiResponse>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "mystore/products",
          resource_type: "image",
        },
        (error, result) => {
          if (error) {
            reject(error);
            return;
          }

          if (!result) {
            reject(new Error("آپلود تصویر ناموفق بود."));
            return;
          }

          resolve(result);
        },
      );

      uploadStream.end(buffer);
    });

    // ارسال اطلاعات تصویر به فرانت‌اند
    return NextResponse.json({
      url: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    console.error("Image upload error:", error);

    return NextResponse.json(
      { message: "آپلود تصویر با خطا مواجه شد.", code: "UPLOAD_FAILED" },
      { status: 500 },
    );
  }
}
export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const publicIds = body.publicIds;

    // بررسی آرایه شناسه تصاویر
    if (
      !Array.isArray(publicIds) ||
      publicIds.length === 0 ||
      publicIds.length > 50 ||
      !publicIds.every(
        (id: unknown) =>
          typeof id === "string" && id.startsWith("mystore/products/"),
      )
    ) {
      return NextResponse.json(
        { message: "شناسه تصاویر معتبر نیست.", code: "INVALID_PUBLIC_IDS" },
        { status: 400 },
      );
    }

    // جلوگیری از ارسال شناسه تکراری
    const uniquePublicIds = [...new Set(publicIds)];

    // حذف تصاویر از Cloudinary
    const result = await cloudinary.api.delete_resources(uniquePublicIds, {
      resource_type: "image",
    });

    return NextResponse.json({
      message: "درخواست حذف تصاویر انجام شد.",
      deleted: result.deleted,
    });
  } catch (error) {
    console.error("Image deletion error:", error);

    return NextResponse.json(
      {
        message: "حذف تصاویر از Cloudinary با خطا مواجه شد.",
        code: "DELETE_FAILED",
      },
      { status: 500 },
    );
  }
}
