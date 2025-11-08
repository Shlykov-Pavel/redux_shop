import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const picturesApi = createApi({
    tagTypes: ['genres',],
    reducerPath: 'picturesApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:3001'
    }),
    endpoints: (builder) => ({
        getGenres: builder.query({
            query: () => "genres"
        }),
        getPicturesByGenre: builder.query({
            query: (genre) => `pictures?genre=${genre}`,
            transformResponse: (response) => response.result
        }),
        createOrder: builder.mutation({
            query: (cart) => ({
                url: 'order',
                method: 'POST',
                body: { cart }
            })
        })
    })
});

export const { useCreateOrderMutation, useGetPicturesByGenreQuery, useGetGenresQuery } = picturesApi;