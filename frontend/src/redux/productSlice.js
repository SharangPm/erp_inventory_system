import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';
const errorMessage = (error) => error.response?.data?.message || 'Request failed.';
export const fetchProducts = createAsyncThunk('products/fetch', async (_, { rejectWithValue }) => { try { return (await api.get('/products')).data; } catch (error) { return rejectWithValue(errorMessage(error)); } });
export const createProduct = createAsyncThunk('products/create', async (data, { rejectWithValue }) => { try { return (await api.post('/products', data)).data; } catch (error) { return rejectWithValue(errorMessage(error)); } });
export const updateStock = createAsyncThunk('products/stock', async ({ id, stock }, { rejectWithValue }) => { try { return (await api.patch(`/products/${id}/stock`, { stock })).data; } catch (error) { return rejectWithValue(errorMessage(error)); } });
export const syncProducts = createAsyncThunk('products/sync', async (_, { rejectWithValue }) => { try { return (await api.post('/products/sync')).data; } catch (error) { return rejectWithValue(errorMessage(error)); } });
const slice = createSlice({ name: 'products', initialState: { items: [], loading: false, error: null }, reducers: { productReceived: (state, action) => { const index = state.items.findIndex((item) => item._id === action.payload._id); if (index >= 0) state.items[index] = action.payload; else state.items.unshift(action.payload); } }, extraReducers: (builder) => builder
  .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null; }).addCase(fetchProducts.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; }).addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
  .addCase(createProduct.fulfilled, (state, action) => { state.items.unshift(action.payload); }).addCase(updateStock.fulfilled, (state, action) => { const index = state.items.findIndex((item) => item._id === action.payload._id); if (index >= 0) state.items[index] = action.payload; }) });
export const { productReceived } = slice.actions; export default slice.reducer;
