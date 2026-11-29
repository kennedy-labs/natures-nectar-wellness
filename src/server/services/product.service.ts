import { unstable_cache } from "next/cache";
import { cache } from "react";

import { Prisma } from "@prisma/client";

import {
  createProductSchema,
  updateProductSchema,
} from "@/features/products/validations/product.validation";
import { createProductSlug } from "@/features/products/utils/product.utils";
import {
  getProductProblemMeta,
  isStorefrontReadyProduct,
  matchesSymptomOrTextQuery,
} from "@/features/products/utils/problem-taxonomy";
import { ApiError } from "@/server/http/api-error";
import {
  createProduct as createProductRecord,
  deleteProduct as deleteProductRecord,
  findAllProducts,
  findAllProductsForAdmin,
  findActiveProductsByCategorySlug,
  findActiveProductBySlug,
  findFeaturedProducts,
  findPopularProducts,
  permanentlyDeleteProduct as permanentlyDeleteProductRecord,
  updateProduct as updateProductRecord,
} from "@/server/repositories/product.repository";

const getCachedAllProducts = unstable_cache(
  async () => findAllProducts(),
  ["storefront-all-products"],
  { revalidate: 60, tags: ["products"] }
);

const getCachedFeaturedProducts = unstable_cache(
  async () => findFeaturedProducts(),
  ["storefront-featured-products"],
  { revalidate: 60, tags: ["products"] }
);

const getCachedPopularProducts = unstable_cache(
  async (limit: number) => findPopularProducts(limit),
  ["storefront-popular-products"],
  { revalidate: 60, tags: ["products", "orders"] }
);

const getCachedProductsByCategorySlug = unstable_cache(
  async (slug: string) => findActiveProductsByCategorySlug(slug),
  ["storefront-category-products"],
  { revalidate: 60, tags: ["products", "categories"] }
);

const getCachedProductBySlug = unstable_cache(
  async (slug: string) => findActiveProductBySlug(slug),
  ["storefront-product-by-slug"],
  { revalidate: 60, tags: ["products"] }
);

export const getAllProducts = cache(async () => getCachedAllProducts());

export const getFeaturedProducts = cache(async () =>
  getCachedFeaturedProducts()
);

export const getPopularProducts = cache(async (limit = 6) =>
  getCachedPopularProducts(limit)
);

export async function searchStorefrontProducts(params: {
  query?: string;
  categorySlug?: string;
  problemId?: string;
  limit?: number;
}) {
  const query = params.query?.trim().slice(0, 80) || undefined;
  const categorySlug = params.categorySlug?.trim().slice(0, 80) || undefined;
  const problemId = params.problemId?.trim().slice(0, 60) || undefined;

  const all = await getAllProducts();
  let filtered = all.filter(isStorefrontReadyProduct);

  if (categorySlug) {
    filtered = filtered.filter(
      (product) => product.category?.slug === categorySlug
    );
  }

  if (problemId) {
    filtered = filtered.filter(
      (product) => getProductProblemMeta(product).pillarId === problemId
    );
  }

  if (query) {
    filtered = filtered.filter((product) =>
      matchesSymptomOrTextQuery(product, query)
    );
  }

  filtered.sort((a, b) => {
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    if (a.stockQuantity > 0 && b.stockQuantity <= 0) return -1;
    if (a.stockQuantity <= 0 && b.stockQuantity > 0) return 1;
    return 0;
  });

  if (params.limit) {
    const safeLimit = Math.max(1, Math.min(params.limit, 50));
    return filtered.slice(0, safeLimit);
  }

  return filtered;
}

export async function getAllProductsForAdmin() {
  return findAllProductsForAdmin();
}

export const getProductsByCategorySlug = cache(async (slug: string) =>
  getCachedProductsByCategorySlug(slug)
);

export const getProductBySlug = cache(async (slug: string) =>
  getCachedProductBySlug(slug)
);

export async function createProduct(input: unknown) {
  const data = createProductSchema.parse(input);

  if (data.image?.startsWith("/api/media/")) {
    throw new ApiError(
      400,
      "INVALID_IMAGE",
      "Upload a new photo or provide a direct image URL."
    );
  }

  return createProductRecord({
    name: data.name,
    description: data.description,
    benefits: data.benefits,
    usageInstructions: data.usageInstructions,
    ingredients: data.ingredients,
    price: data.price,
    stockQuantity: data.stockQuantity,
    image: data.image,
    isFeatured: data.isFeatured,
    isActive: data.isActive,
    categoryId: data.categoryId,
    slug: createProductSlug(data.name),
  });
}

export async function updateProduct(id: string, input: unknown) {
  const data = updateProductSchema.parse(input);
  const safeImage = data.image?.startsWith("/api/media/")
    ? undefined
    : data.image;

  return updateProductRecord(id, {
    name: data.name,
    description: data.description,
    benefits: data.benefits,
    usageInstructions: data.usageInstructions,
    ingredients: data.ingredients,
    price: data.price,
    stockQuantity: data.stockQuantity,
    image: safeImage,
    isFeatured: data.isFeatured,
    isActive: data.isActive,
    categoryId: data.categoryId,
    slug: data.name ? createProductSlug(data.name) : undefined,
  });
}

export async function deleteProduct(id: string) {
  return deleteProductRecord(id);
}

export async function permanentlyDeleteProduct(id: string) {
  try {
    const deleted = await permanentlyDeleteProductRecord(id);
    if (!deleted) {
      throw new ApiError(
        404,
        "NOT_FOUND",
        "That product no longer exists."
      );
    }
    return deleted;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (
      (error instanceof Error &&
        (error.message === "PRODUCT_HAS_ACTIVE_ORDERS" ||
          error.message === "PRODUCT_HAS_ORDERS")) ||
      (error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2003")
    ) {
      throw new ApiError(
        409,
        "PRODUCT_HAS_ACTIVE_ORDERS",
        "This product is part of an active customer order and cannot be permanently deleted until that order is completed or cancelled. Archive it instead to hide it from the storefront."
      );
    }
    throw error;
  }
}
