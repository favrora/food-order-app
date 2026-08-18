import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { getCachedData, setCachedData } from './cache';

const API_URL = 'https://dummyjson.com/';

const fetchWithCache = async (endpoint, transform = (data) => data) => {
  const url = new URL(endpoint, API_URL).toString();
  const cachedData = getCachedData(url);

  if (cachedData) return cachedData;

  const response = await fetch(url);
  if (!response.ok) throw new Error(`API request failed (${response.status})`);

  const data = transform(await response.json());
  setCachedData(url, data);

  return data;
};

const asQueryResult = async (request) => {
  try {
    return { data: await request() };
  } catch (error) {
    return {
      error: {
        status: 'FETCH_ERROR',
        error: error instanceof Error ? error.message : 'Request failed',
      },
    };
  }
};

export const normalizeRecipes = ({ recipes = [] }) =>
  recipes.map((recipe) => ({
    id: recipe.id,
    name: recipe.name,
    french_name: `${recipe.cuisine} cuisine`,
    rating_quality: Math.max(4.5, recipe.caloriesPerServing / 50).toFixed(2),
    image: recipe.image,
  }));

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    getCategories: builder.query({
      queryFn: () => asQueryResult(() => fetchWithCache('recipes/tags')),
    }),

    getProductsByCategory: builder.query({
      queryFn: (category) =>
        asQueryResult(() =>
          fetchWithCache(
            `recipes/tag/${encodeURIComponent(category)}`,
            normalizeRecipes
          )
        ),
    }),

    createOrder: builder.mutation({
      // Real API request (uncomment when API is available)
      /*
      query: ({ cartItems, deliveryData }) => ({
        url: 'create-order',
        method: 'POST',
        body: {
          products: cartItems.map((item) => item.name),
          delivery: deliveryData,
        },
      }),
      */

      // Mocked API response (instant success)
      queryFn: async ({ cartItems, deliveryData }) => {
        console.log({
          message: 'Order successfully created!',
          products: cartItems.map((item) => item.name),
          delivery: deliveryData,
        });

        return { data: { success: true } };
      },
    }),

    getOrderStatus: builder.query({
      // Real API request (uncomment when API is available)
      /*
      query: (orderId) => ({
        url: `order-status/${orderId}`,
        method: 'GET',
      }),
      */

      // Mocked API response (instant success)
      queryFn: async () => {
        let status = 0;
        return new Promise((resolve) => {
          setTimeout(() => {
            status = 1;
            resolve({ data: { status } });
          }, 3000);
        });
      },
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery,
  useCreateOrderMutation,
  useGetOrderStatusQuery,
} = api;
