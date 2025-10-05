// eslint-disable-next-line boundaries/element-types
import { IShaderInput } from '@/entities/shader-input';

export const SHADER_CODE: string = `
precision mediump float;
varying vec2 vTextureCoord;
uniform vec2 iResolution;
uniform float iTime;
uniform float iSpeed;
uniform vec2 iMouse;
uniform float iWhell;

uniform vec3 iMainColor;
uniform vec3 iColor2;
uniform vec3 iColor3;
uniform vec3 iColor4;

uniform float iData1;
uniform float iData2;
uniform float iData3;
uniform float iData4;

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  vec2 uv = ((iWhell / 1000.) * fragCoord - iResolution.xy) / min(iResolution.x, iResolution.y);

  // Calculate distance from center for dimming the center
  vec2 center = iResolution.xy * 0.5;

  for(float i = 1.0; i < 10.0; i++){
    uv.x += 0.6 / i * cos(i * 2.5 * uv.y + iTime);
    uv.y += 0.6 / i * cos(i * 1.5 * uv.x + iTime);
  }

  // Determine color based on reminder state
  float k = abs(sin(iTime - uv.y - uv.x));
  fragColor = vec4(iMainColor / k, 1.0);
}

void main() {
  vec2 fragCoord = vTextureCoord * iResolution;

  vec4 color;
  mainImage(color, fragCoord);
  gl_FragColor = color;
}
`;

export const SHADER_INPUT: IShaderInput = {
  mainColor: '#050733',
  data1: 3,
  whell: 5000,
};
