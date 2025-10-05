export interface IShaderInput {
  mainColor: string;
  color2?: string;
  color3?: string;
  color4?: string;
  whell?: number;
  mousePosition?: Vector2;
  rotation?: Vector3;
  drag?: Vector2;
  speed?: number;
  data1?: number;
  data2?: number;
  data3?: number;
  data4?: number;
  angel1?: number;
  angel2?: number;
  angel3?: number;
  angel4?: number;
}

export type Vector2 = {
  x: number;
  y: number;
};

export type Vector3 = {
  x: number;
  y: number;
  z: number;
};
