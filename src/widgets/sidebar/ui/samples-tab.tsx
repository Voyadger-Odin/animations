import { useState } from 'react';

import { shaderCodeStore } from '@/entities/shader-code';
import { shaderInputStore } from '@/entities/shader-input';
import { SHADERS_LIST, TShaders } from '@/shared/data/shaders';
import { useAppDispatch } from '@/shared/lib/redux';
import { cn } from '@/shared/lib/utils';
import { ShaderCanvas } from '@/widgets/canvas';

const ShaderTemplateItem = ({ shader }: { shader: TShaders }) => {
  const dispatch = useAppDispatch();
  const [isHovered, setIsHovered] = useState(false);

  const handlerClickItem = (shader: TShaders) => {
    dispatch(shaderCodeStore.thunks.setShaderCode(shader.shader));
    dispatch(shaderInputStore.thunks.setInputs(shader.shaderInput));
  };

  return (
    <div
      className={cn(
        'bg-[#111] p-2 rounded-lg border border-[#0000]',
        'flex flex-col gap-2',
        'transition cursor-pointer hover:border-[#fff2] hover:scale-105',
      )}
      onClick={() => {
        handlerClickItem(shader);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={'aspect-square rounded-md'}>
        <ShaderCanvas
          shaderData={shader.shader}
          shaderInputs={shader.shaderInput}
          size={1000}
          className={''}
          isRunning={isHovered}
        />
      </div>
      <span className={'text-[14px] font-bold'}>{shader.name}</span>
    </div>
  );
};

export const SamplesTab = () => {
  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {SHADERS_LIST.map((shader, index) => {
        return <ShaderTemplateItem key={index} shader={shader} />;
      })}
    </div>
  );
};
