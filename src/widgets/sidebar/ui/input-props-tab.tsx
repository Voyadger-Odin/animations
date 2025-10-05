import { HexColorPicker } from 'react-colorful';

import { shaderInputStore } from '@/entities/shader-input';
import { useAppDispatch, useAppSelector } from '@/shared/lib/redux';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import { Slider } from '@/shared/ui/slider';

export const InputPropsTab = () => {
  const dispatch = useAppDispatch();
  const shaderInput = useAppSelector(shaderInputStore.selectors.shaderInputBaseSelector);

  return (
    <div className="flex flex-col gap-6 text-balance p-2 text-[14px]">
      {/* Colors */}
      <div className={'flex flex-row gap-1'}>
        {/* Main color */}
        <div className={'flex-1 flex flex-col items-center'}>
          <div className={'w-[100px] flex justify-center'}>Main color</div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="default">
                <div
                  className={cn('w-[30px] h-[20px] border rounded-xs')}
                  style={{ background: shaderInput.inputs.mainColor }}
                />
                <span className={'min-w-[48px]'}>{shaderInput.inputs.mainColor}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-fit bg-black border-[#fff3]">
              <div className="flex flex-col gap-4">
                <HexColorPicker
                  color={shaderInput.inputs.mainColor}
                  onChange={(color) => {
                    dispatch(shaderInputStore.thunks.setMainColor(color));
                  }}
                />
                <Input
                  value={shaderInput.inputs.mainColor}
                  className={
                    'text-white bg-[#111] border-none text-[14px] font-jetbrains'
                  }
                  onChange={(e) => {
                    dispatch(shaderInputStore.thunks.setMainColor(e.target.value));
                  }}
                />
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Color 2 */}
        <div className={'flex-1 flex flex-col items-center'}>
          <div className={'w-[100px] flex justify-center'}>Color 2</div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="default">
                <div
                  className={cn('w-[30px] h-[20px] border rounded-xs')}
                  style={{ background: shaderInput.inputs.color2 }}
                />
                <span className={'min-w-[48px]'}>{shaderInput.inputs.color2}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-fit bg-black border-[#fff3]">
              <div className="flex flex-col gap-4">
                <HexColorPicker
                  color={shaderInput.inputs.color2}
                  onChange={(color) => {
                    dispatch(shaderInputStore.thunks.setColor2(color));
                  }}
                />
                <Input
                  value={shaderInput.inputs.color2}
                  className={
                    'text-white bg-[#111] border-none text-[14px] font-jetbrains'
                  }
                  onChange={(e) => {
                    dispatch(shaderInputStore.thunks.setColor2(e.target.value));
                  }}
                />
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Color 3 */}
        <div className={'flex-1 flex flex-col items-center'}>
          <div className={'w-[100px] flex justify-center'}>Color 3</div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="default">
                <div
                  className={cn('w-[30px] h-[20px] border rounded-xs')}
                  style={{ background: shaderInput.inputs.color3 }}
                />
                <span className={'min-w-[48px]'}>{shaderInput.inputs.color3}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-fit bg-black border-[#fff3]">
              <div className="flex flex-col gap-4">
                <HexColorPicker
                  color={shaderInput.inputs.color3}
                  onChange={(color) => {
                    dispatch(shaderInputStore.thunks.setColor3(color));
                  }}
                />
                <Input
                  value={shaderInput.inputs.color3}
                  className={
                    'text-white bg-[#111] border-none text-[14px] font-jetbrains'
                  }
                  onChange={(e) => {
                    dispatch(shaderInputStore.thunks.setColor3(e.target.value));
                  }}
                />
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Color 4 */}
        <div className={'flex-1 flex flex-col items-center'}>
          <div className={'w-[100px] flex justify-center'}>Color 4</div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="default">
                <div
                  className={cn('w-[30px] h-[20px] border rounded-xs')}
                  style={{ background: shaderInput.inputs.color4 }}
                />
                <span className={'min-w-[48px]'}>{shaderInput.inputs.color4}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-fit bg-black border-[#fff3]">
              <div className="flex flex-col gap-4">
                <HexColorPicker
                  color={shaderInput.inputs.color4}
                  onChange={(color) => {
                    dispatch(shaderInputStore.thunks.setColor4(color));
                  }}
                />
                <Input
                  value={shaderInput.inputs.color4}
                  className={
                    'text-white bg-[#111] border-none text-[14px] font-jetbrains'
                  }
                  onChange={(e) => {
                    dispatch(shaderInputStore.thunks.setColor4(e.target.value));
                  }}
                />
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Mouse well */}
      <div className={'flex flex-col gap-1'}>
        <Label>Mouse well</Label>
        <Input readOnly value={shaderInput.inputs.whell ?? 0} />
      </div>

      {/* Mouse position */}
      <div className={'flex flex-col gap-1'}>
        <Label>Mouse position</Label>
        <div className={'flex flex-row gap-1'}>
          <Input readOnly value={shaderInput.inputs.mousePosition?.x} />
          <Input readOnly value={shaderInput.inputs.mousePosition?.y} />
        </div>
      </div>

      {/* Rotations */}
      <div className={'flex flex-col gap-1'}>
        <Label>Rotations</Label>
        <div className={'flex flex-row gap-1'}>
          <Input readOnly value={shaderInput.inputs.rotation?.x ?? 0} />
          <Input readOnly value={shaderInput.inputs.rotation?.y ?? 0} />
          <Input readOnly value={shaderInput.inputs.rotation?.z ?? 0} />
        </div>
      </div>

      {/* Drag */}
      <div className={'flex flex-col gap-1'}>
        <Label>Drag</Label>
        <div className={'flex flex-row gap-1'}>
          <Input readOnly value={shaderInput.inputs.drag?.x ?? 0} />
          <Input readOnly value={shaderInput.inputs.drag?.y ?? 0} />
        </div>
      </div>

      {/* Speed */}
      <div className={'flex flex-col gap-1'}>
        <Label>Speed: {shaderInput.inputs.speed}</Label>
        <div className={'flex flex-row gap-1 items-center'}>
          <div className={'flex justify-center'}>0</div>
          <div className={'flex-1'}>
            <Slider
              defaultValue={[shaderInput.inputs?.speed ?? 0]}
              value={[shaderInput.inputs?.speed ?? 0]}
              min={0}
              max={10}
              step={0.01}
              onValueChange={(e) => {
                dispatch(shaderInputStore.thunks.setSpeed(e[0]));
              }}
            />
          </div>
          <div className={'flex justify-center'}>10</div>
        </div>
      </div>

      {/* Data 1 */}
      <div className={'flex flex-col gap-1'}>
        <Label>Data 1: {shaderInput.inputs.data1}</Label>
        <div className={'flex flex-row gap-1 items-center'}>
          <div className={'flex justify-center'}>0</div>
          <div className={'flex-1'}>
            <Slider
              defaultValue={[shaderInput.inputs.data1 ?? 0]}
              value={[shaderInput.inputs.data1 ?? 0]}
              min={0}
              max={100}
              step={0.01}
              onValueChange={(e) => {
                dispatch(shaderInputStore.thunks.setData1(e[0]));
              }}
            />
          </div>
          <div className={'flex justify-center'}>100</div>
        </div>
      </div>

      {/* Data 2 */}
      <div className={'flex flex-col gap-1'}>
        <Label>Data 2: {shaderInput.inputs.data2}</Label>
        <div className={'flex flex-row gap-1 items-center'}>
          <div className={'flex justify-center'}>0</div>
          <div className={'flex-1'}>
            <Slider
              defaultValue={[shaderInput.inputs.data2 ?? 0]}
              value={[shaderInput.inputs.data2 ?? 0]}
              min={0}
              max={100}
              step={0.01}
              onValueChange={(e) => {
                dispatch(shaderInputStore.thunks.setData2(e[0]));
              }}
            />
          </div>
          <div className={'flex justify-center'}>100</div>
        </div>
      </div>

      {/* Data 3 */}
      <div className={'flex flex-col gap-1'}>
        <Label>Data 3: {shaderInput.inputs.data3}</Label>
        <div className={'flex flex-row gap-1 items-center'}>
          <div className={'flex justify-center'}>0</div>
          <div className={'flex-1'}>
            <Slider
              defaultValue={[shaderInput.inputs.data3 ?? 0]}
              value={[shaderInput.inputs.data3 ?? 0]}
              min={0}
              max={100}
              step={0.01}
              onValueChange={(e) => {
                dispatch(shaderInputStore.thunks.setData3(e[0]));
              }}
            />
          </div>
          <div className={'flex justify-center'}>100</div>
        </div>
      </div>

      {/* Data 4 */}
      <div className={'flex flex-col gap-1'}>
        <Label>Data 4: {shaderInput.inputs.data4}</Label>
        <div className={'flex flex-row gap-1 items-center'}>
          <div className={'flex justify-center'}>0</div>
          <div className={'flex-1'}>
            <Slider
              defaultValue={[shaderInput.inputs.data4 ?? 0]}
              value={[shaderInput.inputs.data4 ?? 0]}
              min={0}
              max={100}
              step={0.01}
              onValueChange={(e) => {
                dispatch(shaderInputStore.thunks.setData4(e[0]));
              }}
            />
          </div>
          <div className={'flex justify-center'}>100</div>
        </div>
      </div>

      {/* Angel 1 */}
      <div className={'flex flex-col gap-1'}>
        <Label>Angle 1: {shaderInput.inputs.angel1}</Label>
        <div className={'flex flex-row gap-1 items-center'}>
          <div className={'flex justify-center'}>0</div>
          <div className={'flex-1'}>
            <Slider
              defaultValue={[shaderInput.inputs.angel1 ?? 0]}
              value={[shaderInput.inputs.angel1 ?? 0]}
              min={0}
              max={360}
              step={0.01}
              onValueChange={(e) => {
                dispatch(shaderInputStore.thunks.setAngel1(e[0]));
              }}
            />
          </div>
          <div className={'flex justify-center'}>360</div>
        </div>
      </div>

      {/* Angel 2 */}
      <div className={'flex flex-col gap-1'}>
        <Label>Angle 2: {shaderInput.inputs.angel2}</Label>
        <div className={'flex flex-row gap-1 items-center'}>
          <div className={'flex justify-center'}>0</div>
          <div className={'flex-1'}>
            <Slider
              defaultValue={[shaderInput.inputs.angel2 ?? 0]}
              value={[shaderInput.inputs.angel2 ?? 0]}
              min={0}
              max={360}
              step={0.01}
              onValueChange={(e) => {
                dispatch(shaderInputStore.thunks.setAngel2(e[0]));
              }}
            />
          </div>
          <div className={'flex justify-center'}>360</div>
        </div>
      </div>

      {/* Angel 3 */}
      <div className={'flex flex-col gap-1'}>
        <Label>Angle 3: {shaderInput.inputs.angel3}</Label>
        <div className={'flex flex-row gap-1 items-center'}>
          <div className={'flex justify-center'}>0</div>
          <div className={'flex-1'}>
            <Slider
              defaultValue={[shaderInput.inputs.angel3 ?? 0]}
              value={[shaderInput.inputs.angel3 ?? 0]}
              min={0}
              max={360}
              step={0.01}
              onValueChange={(e) => {
                dispatch(shaderInputStore.thunks.setAngel3(e[0]));
              }}
            />
          </div>
          <div className={'flex justify-center'}>360</div>
        </div>
      </div>

      {/* Angel 4 */}
      <div className={'flex flex-col gap-1'}>
        <Label>Angle 4: {shaderInput.inputs.angel4}</Label>
        <div className={'flex flex-row gap-1 items-center'}>
          <div className={'flex justify-center'}>0</div>
          <div className={'flex-1'}>
            <Slider
              defaultValue={[shaderInput.inputs.angel4 ?? 0]}
              value={[shaderInput.inputs.angel4 ?? 0]}
              min={0}
              max={360}
              step={0.01}
              onValueChange={(e) => {
                dispatch(shaderInputStore.thunks.setAngel4(e[0]));
              }}
            />
          </div>
          <div className={'flex justify-center'}>360</div>
        </div>
      </div>
    </div>
  );
};
