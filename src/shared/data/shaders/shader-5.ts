// eslint-disable-next-line boundaries/element-types
import { IShaderInput } from '@/entities/shader-input';

export const SHADER_CODE: string = `
precision mediump float;
varying vec2 vTextureCoord;
uniform vec2 iResolution;
uniform float iTime;
uniform float iSpeed;
uniform vec2 iMouse;
uniform vec2 iDrag;

uniform vec3 iMainColor;
uniform vec3 iColor2;
uniform vec3 iColor3;
uniform vec3 iColor4;

uniform float iData1;
uniform float iData2;
uniform float iData3;
uniform float iData4;


// Смешивание цветов
vec3 colorA = vec3(0.1, 0.0, 0.3);
vec3 colorB = vec3(0.6, 1.3, 1.0);

void main() {
  vec2 fragCoord = vTextureCoord * iResolution;
  vec2 uv = fragCoord.xy / iResolution.xy;
  uv.x *= iResolution.x / iResolution.y; // Коррекция соотношения сторон

  // Центр ведёт себя как мышь или середина
  vec2 center = iDrag / iResolution.xy;
  center.y =  1. - center.y;

  float dist = distance(uv, center);

  // Анимированная волна
  float pulse = sin(dist * 15.0 - iTime * 2.0) * 0.5 + 0.5;
  float wave = smoothstep(0.8, 0.2, pulse);
  
  // Пульсация радиуса
  float radius = 0.4 + 0.1 * sin(iTime * 0.5);
  float falloff = smoothstep(radius, 0.0, dist);

  // Интерполяция цветов
  vec3 color = mix(colorA, colorB, falloff * wave);
  color = iMainColor * falloff * wave;

  // Лёгкое свечение в центре
  float glow = 0.05 / (dist * dist * 5.0 + 0.01);
  color += glow * vec3(1.0, 0.6, 1.0);

  gl_FragColor = vec4(color, 1.0);
}
`;

export const SHADER_INPUT: IShaderInput = {
  mainColor: '#f00',
  data1: 10,
};
