import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { IShaderInput, Vector2, Vector3 } from '../types';

interface StateProps {
  inputs: IShaderInput;
}

export const initialState: StateProps = {
  inputs: {
    mainColor: '#12155c',
    color2: '#fff',
    color3: '#fff',
    color4: '#fff',
    mousePosition: {
      x: 0,
      y: 0,
    },
    rotation: {
      x: 0,
      y: 0,
      z: 0,
    },
    drag: {
      x: 0,
      y: 0,
    },
    speed: 1,
    data1: 5,
    data2: 5,
    data3: 5,
    data4: 5,
    angel1: 0,
    angel2: 0,
    angel3: 0,
    angel4: 0,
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
    setColor2: (state, action: PayloadAction<string>) => {
      state.inputs.color2 = action.payload;
    },
    setColor3: (state, action: PayloadAction<string>) => {
      state.inputs.color3 = action.payload;
    },
    setColor4: (state, action: PayloadAction<string>) => {
      state.inputs.color4 = action.payload;
    },
    setWhell: (state, action: PayloadAction<number>) => {
      state.inputs.whell = action.payload;
    },
    setMousePosition: (state, action: PayloadAction<Vector2>) => {
      state.inputs.mousePosition = action.payload;
    },
    setRotation: (state, action: PayloadAction<Vector3>) => {
      state.inputs.rotation = action.payload;
    },
    setDrag: (state, action: PayloadAction<Vector2>) => {
      state.inputs.drag = action.payload;
    },
    setSpeed: (state, action: PayloadAction<number>) => {
      state.inputs.speed = action.payload;
    },
    setData1: (state, action: PayloadAction<number>) => {
      state.inputs.data1 = action.payload;
    },
    setData2: (state, action: PayloadAction<number>) => {
      state.inputs.data2 = action.payload;
    },
    setData3: (state, action: PayloadAction<number>) => {
      state.inputs.data3 = action.payload;
    },
    setData4: (state, action: PayloadAction<number>) => {
      state.inputs.data4 = action.payload;
    },
    setAngel1: (state, action: PayloadAction<number>) => {
      state.inputs.angel1 = action.payload;
    },
    setAngel2: (state, action: PayloadAction<number>) => {
      state.inputs.angel2 = action.payload;
    },
    setAngel3: (state, action: PayloadAction<number>) => {
      state.inputs.angel3 = action.payload;
    },
    setAngel4: (state, action: PayloadAction<number>) => {
      state.inputs.angel4 = action.payload;
    },
  },
});
