import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { CreateUserDTO, UpdateUserDTO, User } from '../types/users';
import { getRandomDate } from '../utils/utils';


export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  tagTypes: ['Users', 'User'],
  endpoints: builder => ({
    getUsers: builder.query<{ users: User[]; total: number }, { limit?: number; skip?: number }>({
      query: ({ limit = 10, skip = 0 }) => `/users?limit=${limit}&skip=${skip}`,
      transformResponse: (response: any) => ({
        users: response.users.map((u: any) => ({
          id: u.id,
          firstName: u.firstName,
          lastName: u.lastName,
          email: u.email,
          skills: u.skills ?? [],
          dateRegistered: u.dateRegistered ?? getRandomDate(new Date(2020, 0, 1), new Date()),
        })),
        total: response.total,
      }),
      providesTags: [{ type: 'Users', id: 'LIST' }],
    }),

    getUserById: builder.query<User, number>({
      query: id => `/users/${id}`,
      transformResponse: (u: any) => ({
        id: u.id,
        firstName: u.firstName,
        lastName: u.lastName,
        email: u.email,
        skills: u.skills ?? [],
        dateRegistered: u.dateRegistered ?? getRandomDate(new Date(2020, 0, 1), new Date()),
      }),
      providesTags: (_res, _err, id) => [{ type: 'User', id }],
    }),

    addUser: builder.mutation<User, CreateUserDTO>({
      query: body => ({
        url: '/users/add',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Users', id: 'LIST' }],
    }),

    updateUser: builder.mutation<User, { id: number; body: UpdateUserDTO }>({
      query: ({ id, body }) => ({
        url: `/users/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: (_res, _err, { id }) => [
        { type: 'User', id },
        { type: 'Users', id: 'LIST' },
      ],
    }),

    deleteUser: builder.mutation<{ isDeleted: boolean; id: number }, number>({
      query: id => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Users', id: 'LIST' }],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useAddUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;
