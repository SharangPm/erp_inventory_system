import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';

const savedToken = localStorage.getItem('token');
const savedUser = JSON.parse(localStorage.getItem('user') || 'null');
const request = (path, data) => api.post(path, data).then((response) => response.data);
export const login = createAsyncThunk('auth/login', ({ email, password }, { rejectWithValue }) => request('/auth/login', { email, password }).catch((error) => rejectWithValue(error.response?.data?.message || 'Unable to log in.')));
export const register = createAsyncThunk('auth/register', (data, { rejectWithValue }) => request('/auth/register', data).catch((error) => rejectWithValue(error.response?.data?.message || 'Unable to register.')));
const authSlice = createSlice({ name: 'auth', initialState: { token: savedToken, user: savedUser, isAuthenticated: Boolean(savedToken), loading: false, error: null }, reducers: { logout: (state) => { localStorage.removeItem('token'); localStorage.removeItem('user'); state.token = null; state.user = null; state.isAuthenticated = false; } }, extraReducers: (builder) => builder
  .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
  .addCase(login.fulfilled, (state, action) => { state.loading = false; state.token = action.payload.token; state.user = action.payload.user; state.isAuthenticated = true; localStorage.setItem('token', action.payload.token); localStorage.setItem('user', JSON.stringify(action.payload.user)); })
  .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
  .addCase(register.pending, (state) => { state.loading = true; state.error = null; })
  .addCase(register.fulfilled, (state) => { state.loading = false; })
  .addCase(register.rejected, (state, action) => { state.loading = false; state.error = action.payload; }) });
export const { logout } = authSlice.actions;
export default authSlice.reducer;
