import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: apiBaseUrl,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('adminToken');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Services', 'Projects', 'CaseStudies', 'Blog', 'Team', 'Careers'],
  endpoints: (builder) => ({
    getServices: builder.query({
      query: () => '/api/services',
      providesTags: ['Services'],
    }),
    getProjects: builder.query({
      query: (category) => ({
        url: '/api/projects',
        params: category && category !== 'All' ? { category } : undefined,
      }),
      providesTags: ['Projects'],
    }),
    getCaseStudies: builder.query({
      query: () => '/api/case-studies',
      providesTags: ['CaseStudies'],
    }),
    getBlogPosts: builder.query({
      query: (category) => ({
        url: '/api/blog',
        params: category && category !== 'All' ? { category } : undefined,
      }),
      providesTags: ['Blog'],
    }),
    getTeam: builder.query({
      query: () => '/api/team',
      providesTags: ['Team'],
    }),
    getCareers: builder.query({
      query: () => '/api/careers',
      providesTags: ['Careers'],
    }),
    submitContact: builder.mutation({
      query: (body) => ({
        url: '/api/contact',
        method: 'POST',
        body,
      }),
    }),
    startProject: builder.mutation({
      query: (body) => ({
        url: '/api/start-project',
        method: 'POST',
        body,
      }),
    }),
    adminLogin: builder.mutation({
      query: (body) => ({
        url: '/api/admin/login',
        method: 'POST',
        body,
      }),
    }),
    adminMe: builder.query({
      query: () => '/api/admin/me',
    }),
  }),
});

export const {
  useGetServicesQuery,
  useGetProjectsQuery,
  useGetCaseStudiesQuery,
  useGetBlogPostsQuery,
  useGetTeamQuery,
  useGetCareersQuery,
  useSubmitContactMutation,
  useStartProjectMutation,
  useAdminLoginMutation,
  useAdminMeQuery,
} = apiSlice;
