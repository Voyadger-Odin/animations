import { HexColorPicker } from 'react-colorful';

import { shaderInputStore } from '@/entities/shader-input';
import { useAppDispatch, useAppSelector } from '@/shared/lib/redux';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import { Slider } from '@/shared/ui/slider';

export const InputPropsTab = () => {
  const dispatch = useAppDispatch();
  const shaderInput = useAppSelector(shaderInputStore.selectors.shaderInputBaseSelector);

  const handlerSetMainColor = (mainColor: string) => {
    dispatch(shaderInputStore.thunks.setMainColor(mainColor));
  };

  const handlerSetData1 = (data: number) => {
    dispatch(shaderInputStore.thunks.setData1(data));
  };

  return (
    <div className="flex flex-col gap-6 text-balance p-2 text-[14px]">
      <div className={'flex flex-row'}>
        <div className={'w-[100px] flex justify-center'}>Main color</div>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="default">Open popover</Button>
          </PopoverTrigger>
          <PopoverContent className="w-fit bg-black border-[#fff3]">
            <div className="flex flex-col gap-4">
              <HexColorPicker
                color={shaderInput.inputs.mainColor}
                onChange={(color) => {
                  handlerSetMainColor(color);
                }}
              />
              <Input
                value={shaderInput.inputs.mainColor}
                className={'text-white bg-[#111] border-none text-[14px] font-jetbrains'}
                onChange={(e) => {
                  handlerSetMainColor(e.target.value);
                }}
              />
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className={'flex flex-row items-center'}>
        <div className={'w-[100px] flex justify-center'}>X</div>
        <div className={'flex-1'}>
          <Slider
            defaultValue={[shaderInput.inputs.data1]}
            value={[shaderInput.inputs.data1]}
            min={0}
            max={100}
            step={0.1}
            onValueChange={(e) => {
              handlerSetData1(e[0]);
            }}
          />
        </div>
      </div>
    </div>
  );
};
