import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { HexColorPicker } from 'react-colorful';

import { SHADERS_LIST, TShaders } from '@/shared/data/shaders';
import { cn, hexToRgb, loadLocalData } from '@/shared/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/ui/accordion';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import { Slider } from '@/shared/ui/slider';
import { ShaderCanvas } from '@/widgets/canvas';
import { CodeEditor } from '@/widgets/code-editor';

const ShaderTemplateItem = ({
  shader,
  shaderData,
  setShaderData,
  mainColor,
  setMainColor,
}: {
  shader: TShaders;
  shaderData: string;
  setShaderData: Dispatch<SetStateAction<string>>;
  mainColor: string;
  setMainColor: Dispatch<SetStateAction<string>>;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [selfShaderData, setSelfShaderData] = useState('');

  useEffect(() => {
    loadLocalData(shader.shader).then((data) => {
      setSelfShaderData(data);
    });
  }, [shader]);

  return (
    <div
      className={cn(
        'bg-[#111] p-2 rounded-lg border border-[#0000]',
        'flex flex-col gap-2',
        'transition cursor-pointer hover:border-[#fff2] hover:scale-105',
      )}
      onClick={() => {
        loadLocalData(shader.shader).then((data) => {
          setShaderData(data);
        });
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={'aspect-square rounded-md'}>
        <ShaderCanvas
          shaderData={selfShaderData}
          inputProps={{
            mainColor: mainColor,
          }}
          size={1000}
          hasActiveReminders={false}
          hasUpcomingReminders={false}
          className={''}
          isRunning={isHovered}
        />
      </div>
      <span className={'text-[14px] font-bold'}>{shader.name}</span>
    </div>
  );
};

export const Sidebar = ({
  shaderData,
  setShaderData,
  mainColor,
  setMainColor,
}: {
  shaderData: string;
  setShaderData: Dispatch<SetStateAction<string>>;
  mainColor: string;
  setMainColor: Dispatch<SetStateAction<string>>;
}) => {
  const handleInputShader = (value: string) => {
    setShaderData(value);
  };

  return (
    <div className={'p-1 h-full overflow-hidden'}>
      <Accordion
        type="single"
        collapsible
        className={'h-full max-h-[100%]'}
        defaultValue="item-1"
      >
        <AccordionItem
          value="item-1"
          className={'data-[state=open]:h-[calc(100%-56px*2)] transition'}
        >
          <AccordionTrigger className={'text-[16px]'}>Samples</AccordionTrigger>
          <div className={'max-h-[calc(100%-56px)] overflow-auto'}>
            <AccordionContent className="grid grid-cols-3 gap-4 p-4">
              {SHADERS_LIST.map((shader, index) => {
                return (
                  <ShaderTemplateItem
                    key={index}
                    shader={shader}
                    shaderData={shaderData}
                    setShaderData={setShaderData}
                    mainColor={mainColor}
                    setMainColor={setMainColor}
                  />
                );
              })}
            </AccordionContent>
          </div>
        </AccordionItem>
        <AccordionItem
          value="item-2"
          className={'data-[state=open]:h-[calc(100%-56px*2)]'}
        >
          <AccordionTrigger className={'text-[16px]'}>Input props</AccordionTrigger>
          <div className={'max-h-[calc(100%-56px)] overflow-auto'}>
            <AccordionContent className="flex flex-col gap-6 text-balance p-2 text-[14px]">
              <div className={'flex flex-row'}>
                <div className={'w-[100px] flex justify-center'}>Main color</div>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="default">Open popover</Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-fit bg-black border-[#fff3]">
                    <div className="flex flex-col gap-4">
                      <HexColorPicker
                        color={mainColor}
                        onChange={(color) => {
                          setMainColor(color);
                        }}
                      />
                      <Input
                        value={mainColor}
                        className={
                          'text-white bg-[#111] border-none text-[14px] font-jetbrains'
                        }
                        onChange={(e) => {
                          setMainColor(e.target.value);
                        }}
                      />
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              <div className={'flex flex-row items-center'}>
                <div className={'w-[100px] flex justify-center'}>X</div>
                <div className={'flex-1'}>
                  <Slider defaultValue={[33]} max={100} step={1} />
                </div>
              </div>
            </AccordionContent>
          </div>
        </AccordionItem>
        <AccordionItem
          value="item-3"
          className={'data-[state=open]:h-[calc(100%-56px*2)] border-none'}
        >
          <AccordionTrigger className={'text-[16px]'}>Shader code</AccordionTrigger>
          <div className={'max-h-[calc(100%-56px)] overflow-scroll'}>
            <AccordionContent className="w-full max-w-full">
              <CodeEditor value={shaderData} onChange={handleInputShader} />
            </AccordionContent>
          </div>
        </AccordionItem>
      </Accordion>
    </div>
  );
};
