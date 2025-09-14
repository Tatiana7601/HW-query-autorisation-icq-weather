import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react"
import {base_url} from "../../utils/constats.ts";
import type {
    ChangePasswordArgs,
    UpdateProfileArgs,
    UserProfile,
    UserRegister
} from "../../utils/types";




export const autorisationApi = createApi({
    reducerPath: 'autorisationApi',
    baseQuery: fetchBaseQuery({baseUrl: base_url}),
    endpoints: builder => ({
        registerUser: builder.mutation<UserProfile, UserRegister>({
            query: (user) => ({
                url: '/user',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: user
            })
        }),

        loginUser: builder.mutation<UserProfile, string>({
            query: (token:string) => ({
                url: '/login',
                method: 'POST',
                headers: {
                    'Authorization': token,
                }
            })
        }),

        updateProfile: builder.mutation<UserProfile,  UpdateProfileArgs>({
            query: ({user, token}) => ({
                url: `/account/user/${user.login}`,
                method: 'PATCH',
                headers: {
                    'Authorization':token,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(user)
            })
        }),

        changePassword: builder.mutation<string, ChangePasswordArgs>({
            query: ({newPassword, token}) => ({
                url: '/account/password',
                method: 'PATCH',
                headers: {
                    'Authorization': token,
                    'X-Password': newPassword
                },
            })
        }),


    })

})


export const {useRegisterUserMutation,
                useLoginUserMutation,
                useUpdateProfileMutation,
                useChangePasswordMutation} = autorisationApi;


