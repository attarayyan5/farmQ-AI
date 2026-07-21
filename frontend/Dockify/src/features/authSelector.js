export const selectAuth = (state) => state.auth;

export const selectUser = (state) => state.auth.user;

export const selectLoading = (state) => state.auth.loading;

export const selectIsAuthenticated = (state) =>
    state.auth.isAuthenticated;