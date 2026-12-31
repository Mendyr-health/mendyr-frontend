import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { apiUrl } from '@/lib/api-client';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: apiUrl('/api/v1/'),
    credentials: 'include',
    prepareHeaders: (headers) => {
      // Tokens are handled via httpOnly cookies in Mendyr architecture,
      // so we don't need to manually attach an Authorization header here.
      // We can attach CSRF tokens or other generic headers if needed.
      return headers;
    },
  }),
  tagTypes: ['User', 'Patient', 'Nurse', 'Admin', 'Service', 'Waitlist', 'Contact', 'Settings'],
  endpoints: () => ({}),
});
