import Container from "@/components/Container";
import StoreLayout from "@/components/StoreLayout";
import ProductsList from "@/components/ProductsList";
import Pagination from "@/components/pagination";
import { getProducts } from "@/services/productApi";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { useTranslations } from "next-intl";

type StoreSearchParams = {
  page?: string;
  search?: string;
  minPrice?: string;
  maxPrice?: string;
};

interface StoreProps {
  searchParams: Promise<StoreSearchParams>;
}

function parsePrice(value?: string): number | undefined {
  if (!value?.trim()) return undefined;

  const price = Number(value);

  return Number.isFinite(price) && price >= 0 ? price : undefined;
}

async function StoreContent({ searchParams }: StoreProps) {
  const params = await searchParams;

  // Current Page
  const pageNumber = Number(params.page);

  const currentPage =
    Number.isSafeInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;

  // Filters
  const search = params.search?.trim() || undefined;
  const minPrice = parsePrice(params.minPrice);
  const maxPrice = parsePrice(params.maxPrice);

  // Fetch Products
  const productsResponse = await getProducts(currentPage, 4, {
    search,
    minPrice,
    maxPrice,
  });

  // Redirect if current page exceeds available pages
  if (productsResponse.pages > 0 && currentPage > productsResponse.pages) {
    const redirectParams = new URLSearchParams();

    if (search) redirectParams.set("search", search);
    if (minPrice !== undefined) {
      redirectParams.set("minPrice", String(minPrice));
    }
    if (maxPrice !== undefined) {
      redirectParams.set("maxPrice", String(maxPrice));
    }

    const query = redirectParams.toString();

    redirect(query ? `/store?${query}` : "/store");
  }

  return (
    <>
      <ProductsList products={productsResponse.data} />

      <Pagination
        currentPage={currentPage}
        totalPages={productsResponse.pages}
        prevPage={productsResponse.prev}
        nextPage={productsResponse.next}
        search={search}
        minPrice={minPrice}
        maxPrice={maxPrice}
      />
    </>
  );
}

function Store({ searchParams }: StoreProps) {
  const t = useTranslations("Store");

  return (
    <Container>
      <StoreLayout>
        <Suspense fallback={<p>{t("loading")}</p>}>
          <StoreContent searchParams={searchParams} />
        </Suspense>
      </StoreLayout>
    </Container>
  );
}

export default Store;
