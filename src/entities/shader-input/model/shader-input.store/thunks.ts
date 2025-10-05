import { createAsyncThunk } from '@reduxjs/toolkit';

import { IShaderInput, Vector2, Vector3 } from '@/entities/shader-input';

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

export const setColor2 = createAsyncThunk(
  'shaderInput/color2',
  async (color: string, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setColor2(color));
  },
);

export const setColor3 = createAsyncThunk(
  'shaderInput/color3',
  async (color: string, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setColor3(color));
  },
);

export const setColor4 = createAsyncThunk(
  'shaderInput/color4',
  async (color: string, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setColor4(color));
  },
);

export const setWhell = createAsyncThunk(
  'shaderInput/whell',
  async (whell: number, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setWhell(whell));
  },
);

export const setMousePosition = createAsyncThunk(
  'shaderInput/mousePosition',
  async (mousePosition: Vector2, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setMousePosition(mousePosition));
  },
);

export const setRotation = createAsyncThunk(
  'shaderInput/rotation',
  async (rotation: Vector3, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setRotation(rotation));
  },
);

export const setDrag = createAsyncThunk(
  'shaderInput/drag',
  async (drag: Vector2, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setDrag(drag));
  },
);

export const setSpeed = createAsyncThunk(
  'shaderInput/speed',
  async (speed: number, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setSpeed(speed));
  },
);

export const setData1 = createAsyncThunk(
  'shaderInput/data1',
  async (data: number, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setData1(data));
  },
);

export const setData2 = createAsyncThunk(
  'shaderInput/data2',
  async (data: number, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setData2(data));
  },
);

export const setData3 = createAsyncThunk(
  'shaderInput/data3',
  async (data: number, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setData3(data));
  },
);

export const setData4 = createAsyncThunk(
  'shaderInput/data4',
  async (data: number, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setData4(data));
  },
);

export const setAngel1 = createAsyncThunk(
  'shaderInput/angel1',
  async (angel: number, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setAngel1(angel));
  },
);

export const setAngel2 = createAsyncThunk(
  'shaderInput/angel2',
  async (angel: number, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setAngel2(angel));
  },
);

export const setAngel3 = createAsyncThunk(
  'shaderInput/angel3',
  async (angel: number, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setAngel3(angel));
  },
);

export const setAngel4 = createAsyncThunk(
  'shaderInput/angel4',
  async (angel: number, { dispatch }) => {
    dispatch(shaderInputSlice.actions.setAngel4(angel));
  },
);
