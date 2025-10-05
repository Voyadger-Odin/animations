// eslint-disable-next-line boundaries/element-types
import { IShaderInput } from '@/entities/shader-input';

export const SHADER_CODE: string = `
precision mediump float;
varying vec2 vTextureCoord;
uniform vec2 iResolution;
uniform float iTime;
uniform float iSpeed;
uniform vec2 iMouse;
uniform vec3 iRotation;
uniform vec2 iDrag;

uniform vec3 iMainColor;
uniform vec3 iColor2;
uniform vec3 iColor3;
uniform vec3 iColor4;

uniform float iData1;
uniform float iData2;
uniform float iData3;
uniform float iData4;

mat2 m(float a){float c=cos(a), s=sin(a);return mat2(c,-s,s,c);}
float map(vec3 p){
    p.xz*= m(iTime*iSpeed*0.4);p.xy*= m(iTime*iSpeed*0.3);
    vec3 q = p*2.+iTime*iSpeed;
    return length(p+vec3(sin(iTime*iSpeed*0.7)))*log(length(p)+1.) + sin(q.x+sin(q.z+sin(q.y)))*0.5 - 1.;
}

void mainImage( out vec4 fragColor, in vec2 fragCoord ){
\tvec2 p = fragCoord.xy/iResolution.y - vec2(.6,.5);
    vec3 cl = vec3(0.);
    float d = 2.5;
    for(int i=0; i<=5; i++)\t{
\t\tvec3 p = vec3(0,0,5.) + normalize(vec3(p, -1.))*d;
        float rz = map(p);
\t\tfloat f =  clamp((rz - map(p+.1))*0.5, -.1, 1. );
        vec3 l = vec3(iMainColor.x,iMainColor.y,iMainColor.z) + vec3(5., 2.5, 3.)*f;
        cl = cl*l + smoothstep(2.5, .0, rz)*.7*l;
\t\td += min(rz, 1.);
\t}
    fragColor = vec4(cl, 1.);
}

void main() {
    vec2 fragCoord = vTextureCoord * iResolution;

    vec4 color;
    mainImage(color, fragCoord);
    gl_FragColor = color;
}

`;

export const SHADER_INPUT: IShaderInput = {
  mainColor: '#15005c',
  data1: 10,
};
