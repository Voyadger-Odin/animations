import { MouseEventHandler, useEffect, useRef, useState, WheelEventHandler } from 'react';

import { IShaderInput, Vector2 } from '@/entities/shader-input';
import { hexToRgb } from '@/shared/lib/utils';

import { IBuffers, initBuffers, initShaderProgram } from '../lib/utils';

import { vertexShader } from '../util/shaders';

interface ShaderCanvasProps {
  shaderData: string;
  shaderInputs: IShaderInput;
  size?: number;
  onClick?: () => void;
  onMouseMove?: MouseEventHandler<HTMLCanvasElement>;
  onMouseDrag?: (drag: Vector2) => void;
  onMouseDragStart?: () => void;
  onWheel?: WheelEventHandler<HTMLCanvasElement>;
  isRunning?: boolean;
  className?: string;
}

interface IProgramInfo {
  program: WebGLProgram;
  attribLocations: {
    vertexPosition: GLint;
    textureCoord: GLint;
  };
  uniformLocations: {
    iResolution: WebGLUniformLocation | null;
    iTime: WebGLUniformLocation | null;
    iWhell: WebGLUniformLocation | null;
    iMouse: WebGLUniformLocation | null;
    iRotation: WebGLUniformLocation | null;
    iDrag: WebGLUniformLocation | null;
    iMainColor: WebGLUniformLocation | null;
    iColor2: WebGLUniformLocation | null;
    iColor3: WebGLUniformLocation | null;
    iColor4: WebGLUniformLocation | null;
    speed: WebGLUniformLocation | null;
    iData1: WebGLUniformLocation | null;
    iData2: WebGLUniformLocation | null;
    iData3: WebGLUniformLocation | null;
    iData4: WebGLUniformLocation | null;
  };
}

export const ShaderCanvas = ({
  shaderData,
  shaderInputs,
  size = 600,
  onClick,
  isRunning = true,
  onMouseMove,
  onMouseDrag,
  onMouseDragStart,
  onWheel,
  className,
}: ShaderCanvasProps) => {
  const [isDrag, setIsDrag] = useState(false);
  const [mousePosition, setMousePosition] = useState<Vector2>({ x: 0, y: 0 });
  const [mousePositionStart, setMousePositionStart] = useState<Vector2 | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const programInfoRef = useRef<IProgramInfo | null>(null);
  const animationRef = useRef<number>(0);

  const whellRef = useRef<number>(0); // Store mouse position in ref instead of state
  const mousePositionRef = useRef<[number, number]>([0.5, 0.5]); // Store mouse position in ref instead of state
  const rotationRef = useRef<[number, number, number]>([0.0, 0.0, 0.0]); // Store mouse position in ref instead of state
  const dragRef = useRef<[number, number]>([0.0, 0.0]);

  const mainColorRef = useRef<[number, number, number]>([0.5, 0.5, 0.5]);
  const color2Ref = useRef<[number, number, number]>([0.5, 0.5, 0.5]);
  const color3Ref = useRef<[number, number, number]>([0.5, 0.5, 0.5]);
  const color4Ref = useRef<[number, number, number]>([0.5, 0.5, 0.5]);

  const speedRef = useRef<number>(1); // Store mouse position in ref instead of state

  const data1Ref = useRef<number>(1); // Store mouse position in ref instead of state
  const data2Ref = useRef<number>(1); // Store mouse position in ref instead of state
  const data3Ref = useRef<number>(1); // Store mouse position in ref instead of state
  const data4Ref = useRef<number>(1); // Store mouse position in ref instead of state

  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) {
      console.error('WebGL not supported');
      return;
    }

    // Use the vertex shader and selected fragment shader
    const vsSource = vertexShader;
    const fsSource = shaderData;

    // Initialize shader program
    const shaderProgram = initShaderProgram(gl, vsSource, fsSource);
    if (!shaderProgram) return;

    programInfoRef.current = {
      program: shaderProgram,
      attribLocations: {
        vertexPosition: gl.getAttribLocation(shaderProgram, 'aVertexPosition'),
        textureCoord: gl.getAttribLocation(shaderProgram, 'aTextureCoord'),
      },
      uniformLocations: {
        iResolution: gl.getUniformLocation(shaderProgram, 'iResolution'),
        iTime: gl.getUniformLocation(shaderProgram, 'iTime'),
        iWhell: gl.getUniformLocation(shaderProgram, 'iWhell'),
        iMouse: gl.getUniformLocation(shaderProgram, 'iMouse'),
        iRotation: gl.getUniformLocation(shaderProgram, 'iRotation'),
        iDrag: gl.getUniformLocation(shaderProgram, 'iDrag'),
        iMainColor: gl.getUniformLocation(shaderProgram, 'iMainColor'),
        iColor2: gl.getUniformLocation(shaderProgram, 'iColor2'),
        iColor3: gl.getUniformLocation(shaderProgram, 'iColor3'),
        iColor4: gl.getUniformLocation(shaderProgram, 'iColor4'),
        speed: gl.getUniformLocation(shaderProgram, 'iSpeed'),
        iData1: gl.getUniformLocation(shaderProgram, 'iData1'),
        iData2: gl.getUniformLocation(shaderProgram, 'iData2'),
        iData3: gl.getUniformLocation(shaderProgram, 'iData3'),
        iData4: gl.getUniformLocation(shaderProgram, 'iData4'),
      },
    };

    // Create buffers
    const buffers = initBuffers(gl);
    const startTime = Date.now();

    // Set canvas size
    canvas.width = size as number;
    canvas.height = size as number;
    gl.viewport(0, 0, canvas.width, canvas.height);

    // Render function
    const render = () => {
      const currentTime = (Date.now() - startTime) / 1000;

      // Get the current mouse position from ref
      const whell = whellRef.current;
      const mousePos = mousePositionRef.current;
      const rotation = rotationRef.current;
      const drag = dragRef.current;
      const mainColor = mainColorRef.current;
      const color2 = color2Ref.current;
      const color3 = color3Ref.current;
      const color4 = color4Ref.current;
      const speed = speedRef.current;
      const data1 = data1Ref.current;
      const data2 = data2Ref.current;
      const data3 = data3Ref.current;
      const data4 = data4Ref.current;

      drawScene({
        gl: gl!,
        programInfo: programInfoRef.current,
        buffers: buffers,
        currentTime: currentTime,
        width: canvas.width,
        height: canvas.height,
        whell: whell,
        mousePos: mousePos, // Pass current mouse position from ref
        rotation: rotation,
        drag: drag,
        mainColor: mainColor,
        color2: color2,
        color3: color3,
        color4: color4,
        speed: speed,
        data1: data1,
        data2: data2,
        data3: data3,
        data4: data4,
      });
      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationRef.current);
      // Clean up WebGL resources
      if (gl && shaderProgram) {
        gl.deleteProgram(shaderProgram);
      }
    };
  }, [size, shaderData, isRunning]);

  // Draw the scene
  function drawScene({
    gl,
    programInfo,
    buffers,
    currentTime,
    width,
    height,
    whell,
    mousePos,
    rotation,
    drag,
    mainColor,
    color2,
    color3,
    color4,
    speed,
    data1,
    data2,
    data3,
    data4,
  }: {
    gl: WebGLRenderingContext;
    programInfo: IProgramInfo | null;
    buffers: IBuffers;
    currentTime: number;
    width: number;
    height: number;
    whell: number;
    mousePos: [number, number];
    rotation: [number, number, number];
    drag: [number, number];
    // Colors
    mainColor: [number, number, number];
    color2: [number, number, number];
    color3: [number, number, number];
    color4: [number, number, number];
    // Speed
    speed: number;
    // Data
    data1: number;
    data2: number;
    data3: number;
    data4: number;
  }) {
    if (!programInfo) {
      return;
    }

    gl.clearColor(0.0, 0.0, 0.0, 0.0);
    gl.clearDepth(1.0);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // Tell WebGL to use our program when drawing
    gl.useProgram(programInfo.program);

    // Set shader uniforms
    gl.uniform2f(programInfo.uniformLocations.iResolution, width, height);
    gl.uniform1f(programInfo.uniformLocations.iTime, isRunning ? currentTime : 0);
    gl.uniform1f(programInfo.uniformLocations.iWhell, whell);
    gl.uniform2f(programInfo.uniformLocations.iMouse, mousePos[0], mousePos[1]);
    gl.uniform3f(
      programInfo.uniformLocations.iRotation,
      rotation[0],
      rotation[1],
      rotation[2],
    );
    gl.uniform2f(programInfo.uniformLocations.iDrag, drag[0], drag[1]);
    // Speed
    gl.uniform1f(programInfo.uniformLocations.speed, speed);

    // Colors
    gl.uniform3f(
      programInfo.uniformLocations.iMainColor,
      mainColor[0],
      mainColor[1],
      mainColor[2],
    );
    gl.uniform3f(programInfo.uniformLocations.iColor2, color2[0], color2[1], color2[2]);
    gl.uniform3f(programInfo.uniformLocations.iColor3, color3[0], color3[1], color3[2]);
    gl.uniform3f(programInfo.uniformLocations.iColor4, color4[0], color4[1], color4[2]);

    // Data
    gl.uniform1f(programInfo.uniformLocations.iData1, data1);
    gl.uniform1f(programInfo.uniformLocations.iData2, data2);
    gl.uniform1f(programInfo.uniformLocations.iData3, data3);
    gl.uniform1f(programInfo.uniformLocations.iData4, data4);

    // Set vertex position attribute
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers.position);
    gl.vertexAttribPointer(
      programInfo.attribLocations.vertexPosition,
      2, // 2 components per vertex
      gl.FLOAT, // the data is 32-bit floats
      false, // don't normalize
      0, // stride
      0, // offset
    );
    gl.enableVertexAttribArray(programInfo.attribLocations.vertexPosition); // Set texture coordinate attribute
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers.textureCoord);
    gl.vertexAttribPointer(
      programInfo.attribLocations.textureCoord,
      2, // 2 components per vertex
      gl.FLOAT, // the data is 32-bit floats
      false, // don't normalize
      0, // stride
      0, // offset
    );
    gl.enableVertexAttribArray(programInfo.attribLocations.textureCoord);

    // Draw
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffers.indices);
    gl.drawElements(
      gl.TRIANGLES,
      6, // vertex count
      gl.UNSIGNED_SHORT, // type
      0, // offset
    );
  }

  // Handle mouse leave - reset mouse position to center when cursor leaves canvas
  const handleMouseLeave = () => {
    setIsHovered(false);
    mousePositionRef.current = [0.5, 0.5]; // Reset to center
  };

  useEffect(() => {
    const mainColor = hexToRgb(shaderInputs.mainColor ?? '#f00');
    if (mainColor) {
      mainColorRef.current = [mainColor.r / 255, mainColor.g / 255, mainColor.b / 255];
    }

    const color2 = hexToRgb(shaderInputs.color2 ?? '#f00');
    if (color2) {
      color2Ref.current = [color2.r / 255, color2.g / 255, color2.b / 255];
    }

    const color3 = hexToRgb(shaderInputs.color2 ?? '#f00');
    if (color3) {
      color2Ref.current = [color3.r / 255, color3.g / 255, color3.b / 255];
    }

    const color4 = hexToRgb(shaderInputs.color2 ?? '#f00');
    if (color4) {
      color2Ref.current = [color4.r / 255, color4.g / 255, color4.b / 255];
    }

    // Whell
    if (shaderInputs.whell) {
      whellRef.current = shaderInputs.whell;
    }

    // Mouse position
    if (canvasRef.current && shaderInputs.mousePosition) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (shaderInputs.mousePosition.x - rect.left) / rect.width;
      const y = (shaderInputs.mousePosition.y - rect.top) / rect.height;
      mousePositionRef.current = [x, y]; // Update ref, not state
    }

    // Rotation
    if (shaderInputs.rotation) {
      const x = shaderInputs.rotation.x;
      const y = shaderInputs.rotation.y;
      const z = shaderInputs.rotation.z;
      rotationRef.current = [x, y, z];
    }

    // Drag
    if (shaderInputs.drag) {
      const x = shaderInputs.drag.x;
      const y = shaderInputs.drag.y;
      dragRef.current = [x, y];
    }

    // Speed
    if (shaderInputs.speed) {
      speedRef.current = shaderInputs.speed;
    }

    // Data
    if (shaderInputs.data1) {
      data1Ref.current = shaderInputs.data1;
    }
    if (shaderInputs.data2) {
      data2Ref.current = shaderInputs.data2;
    }
    if (shaderInputs.data3) {
      data3Ref.current = shaderInputs.data3;
    }
    if (shaderInputs.data4) {
      data4Ref.current = shaderInputs.data4;
    }
  }, [shaderInputs]);

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    const mouseOut = (e: MouseEvent) => {
      setIsDrag(false);
    };

    window.addEventListener('mousemove', mouseMove);
    window.addEventListener('mouseout', mouseOut);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      window.addEventListener('mouseout', mouseOut);
    };
  }, []);

  useEffect(() => {
    if (isDrag) {
      document.body.style.cursor = 'grabbing';
      setMousePositionStart(mousePosition);

      if (onMouseDragStart) {
        onMouseDragStart();
      }
    } else {
      document.body.style.cursor = 'default';
      setMousePositionStart(null);
    }
  }, [isDrag]);

  useEffect(() => {
    if (isDrag && onMouseDrag && mousePositionStart) {
      onMouseDrag({
        x: mousePosition.x - mousePositionStart.x,
        y: mousePosition.y - mousePositionStart.y,
      });
    }
  }, [isDrag, mousePosition]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        width: '100%',
        height: '100%',
      }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={onMouseMove}
      onMouseDown={() => {
        setIsDrag(true);
      }}
      onMouseUp={() => {
        setIsDrag(false);
      }}
      onWheel={onWheel}
    />
  );
};
