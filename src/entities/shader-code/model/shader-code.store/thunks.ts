import { createAsyncThunk } from '@reduxjs/toolkit';

import { shaderCodeSlice } from './slice';

export const setShaderCode = createAsyncThunk(
  'shaderCode/code',
  async (code: string, { dispatch }) => {
    dispatch(shaderCodeSlice.actions.setCode(code));
  },
);
