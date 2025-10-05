'use client';

import { useState } from 'react';
import {
  DownloadIcon,
  MaximizeIcon,
  PanelRightCloseIcon,
  PanelRightIcon,
  PlayIcon,
  SkipBackIcon,
} from 'lucide-react';

import { shaderCodeStore } from '@/entities/shader-code';
import { shaderInputStore, Vector2 } from '@/entities/shader-input';
import { useAppDispatch, useAppSelector } from '@/shared/lib/redux';
import { ShaderCanvas } from '@/widgets/canvas';
import { Sidebar } from '@/widgets/sidebar';

import { Menu, MenuButton, Separator } from '../../../widgets/menu';
import { Layout } from './layout';

export const MainPage = () => {
  const dispatch = useAppDispatch();
  const [layoutVariant, setLayoutVariant] = useState<'flex' | 'overlay'>('overlay');
  const [dragStart, setDragStart] = useState<Vector2>({ x: 0, y: 0 });

  const shaderInputs = useAppSelector(shaderInputStore.selectors.shaderInputBaseSelector);
  const shaderCode = useAppSelector(shaderCodeStore.selectors.shaderCodeBaseSelector);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    dispatch(shaderInputStore.thunks.setMousePosition({ x: e.clientX, y: e.clientY }));
  };

  const handleMouseDrag = (drag: Vector2) => {
    const data: Vector2 = {
      x: dragStart.x + drag.x,
      y: dragStart.y + drag.y,
    };

    dispatch(
      shaderInputStore.thunks.setDrag({
        x: data.x,
        y: data.y,
      }),
    );

    let rotationX = data.x;
    while (rotationX < 0) {
      rotationX += 360;
    }
    rotationX %= 360;

    let rotationY = data.y;
    while (rotationY < 0) {
      rotationY += 360;
    }
    rotationY %= 360;

    dispatch(
      shaderInputStore.thunks.setRotation({
        x: rotationX,
        y: rotationY,
        z: 0,
      }),
    );
  };

  const handleMouseDragStart = () => {
    setDragStart(shaderInputs.inputs.drag ?? { x: 0, y: 0 });
  };

  const handleWhell = (e: React.WheelEvent<HTMLCanvasElement>) => {
    dispatch(
      shaderInputStore.thunks.setWhell((shaderInputs.inputs.whell ?? 0) + e.deltaY),
    );
  };

  return (
    <div className={'relative'}>
      <Layout
        variant={layoutVariant}
        shader={
          <ShaderCanvas
            shaderData={shaderCode.code}
            shaderInputs={shaderInputs.inputs}
            size={1000}
            className={''}
            isRunning={true}
            onMouseMove={handleMouseMove}
            onMouseDrag={handleMouseDrag}
            onMouseDragStart={handleMouseDragStart}
            onWheel={handleWhell}
          />
        }
        sidebar={<Sidebar />}
      />

      <div className={'fixed bottom-[5vh] left-1/2 -translate-x-1/2'}>
        <Menu>
          <MenuButton>
            <SkipBackIcon size={15} />
          </MenuButton>
          <MenuButton>
            <PlayIcon size={15} />
            <span>Play</span>
          </MenuButton>
          <span>time</span>
          <MenuButton>
            <DownloadIcon size={15} />
          </MenuButton>
          <Separator />
          <MenuButton
            onClick={() => {
              if (layoutVariant === 'flex') {
                setLayoutVariant('overlay');
              } else {
                setLayoutVariant('flex');
              }
            }}
          >
            {layoutVariant === 'flex' ? (
              <PanelRightIcon size={15} />
            ) : (
              <PanelRightCloseIcon size={15} />
            )}
          </MenuButton>
          <MenuButton>
            <MaximizeIcon size={15} />
          </MenuButton>
        </Menu>
      </div>
    </div>
  );
};
