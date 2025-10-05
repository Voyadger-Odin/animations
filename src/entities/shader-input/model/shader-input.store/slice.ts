import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { IShaderInput } from '../types';

interface StateProps {
  inputs: IShaderInput;
}

export const initialState: StateProps = {
  inputs: {
    mainColor: '#12155c',
    data1: 5,
  },
};

export const shaderInputSlice = createSlice({
  name: 'shaderInput',
  initialState,
  reducers: {
    setInputs: (state, action: PayloadAction<IShaderInput>) => {
      state.inputs = action.payload;
    },
    setMainColor: (state, action: PayloadAction<string>) => {
      state.inputs.mainColor = action.payload;
    },
    setData1: (state, action: PayloadAction<number>) => {
      state.inputs.data1 = action.payload;
    },
  },
});
