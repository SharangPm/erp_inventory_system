import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';
const errorMessage = (error) => error.response?.data?.message || 'Request failed.';
export const fetchOrders = createAsyncThunk('orders/fetch', async (_, { rejectWithValue }) => { try { return (await api.get('/orders')).data; } catch (error) { return rejectWithValue(errorMessage(error)); } });
export const createOrder = createAsyncThunk('orders/create', async (data, { rejectWithValue }) => { try { return (await api.post('/orders', data)).data; } catch (error) { return rejectWithValue(errorMessage(error)); } });
export const updateOrderStatus = createAsyncThunk('orders/status', async ({ id, status }, { rejectWithValue }) => { try { return (await api.patch(`/orders/${id}/status`, { status })).data; } catch (error) { return rejectWithValue(errorMessage(error)); } });
const slice = createSlice({ name: 'orders', initialState: { items: [], loading: false, error: null }, reducers: { orderReceived: (state, action) => { const index = state.items.findIndex((item) => item._id === action.payload._id); if (index >= 0) state.items[index] = action.payload; else state.items.unshift(action.payload); } }, extraReducers: (builder) => builder
  .addCase(fetchOrders.pending, (state) => { state.loading = true; state.error = null; }).addCase(fetchOrders.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; }).addCase(fetchOrders.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
  .addCase(createOrder.fulfilled, (state, action) => { state.items.unshift(action.payload); }).addCase(updateOrderStatus.fulfilled, (state, action) => { const index = state.items.findIndex((item) => item._id === action.payload._id); if (index >= 0) state.items[index] = action.payload; }) });
export const { orderReceived } = slice.actions; export default slice.reducer;
