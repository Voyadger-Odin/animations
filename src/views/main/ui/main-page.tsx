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
import { shaderInputStore } from '@/entities/shader-input';
import { useAppSelector } from '@/shared/lib/redux';
import { ShaderCanvas } from '@/widgets/canvas';
import { Sidebar } from '@/widgets/sidebar';

import { Menu, MenuButton, Separator } from '../../../widgets/menu';
import { Layout } from './layout';

export const MainPage = () => {
  const [layoutVariant, setLayoutVariant] = useState<'flex' | 'overlay'>('overlay');

  const shaderInputs = useAppSelector(shaderInputStore.selectors.shaderInputBaseSelector);
  const shaderCode = useAppSelector(shaderCodeStore.selectors.shaderCodeBaseSelector);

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
