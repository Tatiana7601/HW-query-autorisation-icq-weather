import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/user/userSlice.ts";
import tokenReducer from "../features/token/tokenSlice.ts";
import { autorisationApi } from "../features/api/autorisationApi.ts";

export const store = configureStore({
    reducer: {
        user: userReducer,
        token: tokenReducer,
        [autorisationApi.reducerPath]: autorisationApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(autorisationApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;