import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

axios.defaults.baseURL = 'https://connections-api.goit.global';

const setAuthHeader = token => {
  axios.defaults.headers.common.Authorization = `Bearer ${token}`;
};

const clearAuthHeader = () => {
  axios.defaults.headers.common.Authorization = '';
};

export const register = createAsyncThunk(
  'auth/register',
  async (credentials, thunkAPI) => {
    try {
      const res = await axios.post('/users/signup', credentials);
      setAuthHeader(res.data.token);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async (credentials, thunkAPI) => {
    try {
      const res = await axios.post('/users/login', credentials);
      setAuthHeader(res.data.token);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, thunkAPI) => {
    try {
      await axios.post('/users/logout');
      clearAuthHeader();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const refreshUser = createAsyncThunk(
  'auth/refresh',
  async (_, thunkAPI) => {
    // 1. Adım: Redux state'inden (Persist ile kaydedilmiş) token'ı alıyoruz
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;

    // 2. Adım: Eğer token yoksa (kullanıcı daha önce hiç giriş yapmadıysa), 
    // boşuna API'ye istek atıp 401 hatası alma, işlemi doğrudan iptal et.
    if (persistedToken === null) {
      return thunkAPI.rejectWithValue('Unable to fetch user');
    }

    try {
      // 3. Adım: Token elimizde var! İstek atmadan önce bunu Axios'un başlığına ekle.
      // (Bu fonksiyonu dosyanın yukarısında tanımlamıştınız: axios.defaults.headers.common...)
      setAuthHeader(persistedToken); 

      // 4. Adım: Artık bilet elimizde, güvenle içeri girip kullanıcı verisini alabiliriz.
      const res = await axios.get('/users/current');
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);