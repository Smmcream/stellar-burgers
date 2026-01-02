import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  loginUserApi,
  registerUserApi,
  updateUserApi,
  getUserApi,
  TLoginData,
  TRegisterData,
  logoutApi
} from '../../utils/burger-api';
import { TUser } from '@utils-types';
import { setCookie, getCookie, deleteCookie } from '../../utils/cookie';

interface IUserState {
  user: TUser | null;
  isLoading: boolean;
  error: string | undefined;
  isAuth: boolean;
}

const initialState: IUserState = {
  user: null,
  isLoading: false,
  error: undefined,
  isAuth: false
};

export const checkUserAuth = createAsyncThunk(
  'user/checkAuth',
  async (_, { rejectWithValue }) => {
    const accessToken = getCookie('accessToken');
    console.log('🔍 checkUserAuth: accessToken exists?', !!accessToken);

    if (!accessToken) {
      console.log('❌ checkUserAuth: no token, rejecting');
      return rejectWithValue('Токен не найден');
    }

    try {
      console.log('📞 checkUserAuth: calling getUserApi...');
      const response = await getUserApi();
      console.log('✅ checkUserAuth: response', response);

      if (response && response.success) {
        console.log('🎉 checkUserAuth: success!');
        return {
          user: response.user,
          isAuth: true
        };
      }
      console.log('⚠️ checkUserAuth: response not successful');
      return rejectWithValue('Не удалось получить данные пользователя');
    } catch (err: any) {
      console.error('💥 checkUserAuth error:', err);

      if (
        err.message?.includes('You should be authorised') ||
        err.message?.includes('jwt expired')
      ) {
        console.log('🗑️ Removing invalid tokens...');
        deleteCookie('accessToken');
        deleteCookie('refreshToken');
        localStorage.removeItem('refreshToken');
      }

      return rejectWithValue(err.message || 'Ошибка проверки токена');
    }
  }
);

export const loginUser = createAsyncThunk(
  'user/login',
  async (data: TLoginData, { rejectWithValue }) => {
    try {
      console.log('🔐 loginUser: sending request...');
      const response = await loginUserApi(data);
      console.log('✅ loginUser response:', response);

      if (response.accessToken) {
        const token = response.accessToken;
        console.log(
          '💾 Saving accessToken (first 20 chars):',
          token.substring(0, 20) + '...'
        );

        setCookie('accessToken', token, { path: '/' });
        setTimeout(() => {
          console.log('📋 Cookie after save:', document.cookie);
        }, 100);
      }

      if (response.refreshToken) {
        console.log('💾 Saving refreshToken to localStorage');
        localStorage.setItem('refreshToken', response.refreshToken);
        setCookie('refreshToken', response.refreshToken, { path: '/' });
      }

      return response;
    } catch (err: unknown) {
      if (err instanceof Error) {
        return rejectWithValue(err.message);
      }
      return rejectWithValue('Ошибка входа');
    }
  }
);

export const registerUser = createAsyncThunk(
  'user/register',
  async (data: TRegisterData, { rejectWithValue }) => {
    try {
      console.log('📝 registerUser: sending request...');
      const response = await registerUserApi(data);
      console.log('✅ registerUser response:', response);

      if (response.accessToken) {
        const token = response.accessToken;
        console.log(
          '💾 Saving accessToken (first 20 chars):',
          token.substring(0, 20) + '...'
        );

        setCookie('accessToken', token, { path: '/' });
      }

      if (response.refreshToken) {
        console.log('💾 Saving refreshToken to localStorage');
        localStorage.setItem('refreshToken', response.refreshToken);
        setCookie('refreshToken', response.refreshToken, { path: '/' });
      }

      return response;
    } catch (err: unknown) {
      if (err instanceof Error) {
        return rejectWithValue(err.message);
      }
      return rejectWithValue('Ошибка регистрации');
    }
  }
);

export const updateUser = createAsyncThunk(
  'user/updateInfo',
  async (data: Partial<TRegisterData>, { rejectWithValue }) => {
    try {
      const response = await updateUserApi(data);
      return response;
    } catch (err: unknown) {
      if (err instanceof Error) {
        return rejectWithValue(err.message);
      }
      return rejectWithValue('Ошибка обновления');
    }
  }
);

export const logout = createAsyncThunk(
  'user/logout',
  async (_, { rejectWithValue }) => {
    try {
      await logoutApi();
      deleteCookie('accessToken');
      deleteCookie('refreshToken');
      localStorage.removeItem('refreshToken');
      return { success: true };
    } catch (err: unknown) {
      deleteCookie('accessToken');
      deleteCookie('refreshToken');
      localStorage.removeItem('refreshToken');
      if (err instanceof Error) {
        return rejectWithValue(err.message);
      }
      return rejectWithValue('Ошибка выхода');
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = undefined;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkUserAuth.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkUserAuth.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.user = payload.user;
        state.isAuth = true;
      })
      .addCase(checkUserAuth.rejected, (state) => {
        state.isLoading = false;
        state.isAuth = false;
        state.user = null;
      })

      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = undefined;
        state.isAuth = false;
      })
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.user = payload.user;
        state.isAuth = true;
      })
      .addCase(loginUser.rejected, (state, { payload }) => {
        state.isLoading = false;
        state.error = payload as string;
        state.isAuth = false;
      })

      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = undefined;
        state.isAuth = false;
      })
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.user = payload.user;
        state.isAuth = true;
      })
      .addCase(registerUser.rejected, (state, { payload }) => {
        state.isLoading = false;
        state.error = payload as string;
        state.isAuth = false;
      })

      .addCase(updateUser.pending, (state) => {
        state.isLoading = true;
        state.error = undefined;
      })
      .addCase(updateUser.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.user = payload.user;
      })
      .addCase(updateUser.rejected, (state, { payload }) => {
        state.isLoading = false;
        state.error = payload as string;
      })

      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.isAuth = false;
      })
      .addCase(logout.rejected, (state, { payload }) => {
        state.isLoading = false;
        state.error = payload as string;
        state.user = null;
        state.isAuth = false;
      });
  }
});

export const { clearError } = userSlice.actions;
export default userSlice.reducer;
