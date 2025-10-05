import { createAsyncThunk } from '@reduxjs/toolkit';

import { IShaderInput } from '@/entities/shader-input';

import { shaderInputSlice } from './slice';

export const setInputs = createAsyncThunk(
  'shaderInput/inputs',
  async (inputs: IShaderInput, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setInputs(inputs));
  },
);

export const setMainColor = createAsyncThunk(
  'shaderInput/mainColor',
  async (mainColor: string, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setMainColor(mainColor));
  },
);

export const setData1 = createAsyncThunk(
  'shaderInput/data1',
  async (data: number, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setData1(data));
  },
);
