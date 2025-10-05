// eslint-disable-next-line boundaries/element-types
import { IShaderInput } from '@/entities/shader-input';

import {
  SHADER_CODE as SHADER_CODE_1,
  SHADER_INPUT as SHADER_INPUT_1,
} from './shaders/shader-1';
import {
  SHADER_CODE as SHADER_CODE_2,
  SHADER_INPUT as SHADER_INPUT_2,
} from './shaders/shader-2';
import {
  SHADER_CODE as SHADER_CODE_3,
  SHADER_INPUT as SHADER_INPUT_3,
} from './shaders/shader-3';
import {
  SHADER_CODE as SHADER_CODE_4,
  SHADER_INPUT as SHADER_INPUT_4,
} from './shaders/shader-4';
import {
  SHADER_CODE as SHADER_CODE_5,
  SHADER_INPUT as SHADER_INPUT_5,
} from './shaders/shader-5';

export type TShaders = {
  name: string;
  shader: string;
  shaderInput: IShaderInput;
};

export const SHADERS_LIST: TShaders[] = [
  {
    name: 'Palm',
    shader: SHADER_CODE_1,
    shaderInput: SHADER_INPUT_1,
  },
  {
    name: 'Waves',
    shader: SHADER_CODE_2,
    shaderInput: SHADER_INPUT_2,
  },
  {
    name: 'Drop lines',
    shader: SHADER_CODE_3,
    shaderInput: SHADER_INPUT_3,
  },
  {
    name: 'Microwaves',
    shader: SHADER_CODE_4,
    shaderInput: SHADER_INPUT_4,
  },
  {
    name: 'Pulse',
    shader: SHADER_CODE_5,
    shaderInput: SHADER_INPUT_5,
  },
];
