import { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/shared/ui/resizable';

export interface LayoutProps {
  variant: 'flex' | 'overlay';
  shader: ReactNode;
  sidebar: ReactNode;
}

export const Layout = ({ variant, shader, sidebar }: LayoutProps) => {
  switch (variant) {
    case 'flex':
      return (
        <div className={'w-[100vw] h-[100vh]'}>
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={60}>
              <div className="w-full h-full flex items-center justify-center">
                {shader}
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={40}>
              <div className="w-full h-full">{sidebar}</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      );
    case 'overlay':
      return (
        <div className={'relative'}>
          <div className={'w-[100vw] h-[100vh]'}>{shader}</div>
          <div
            className={cn(
              'fixed top-1/2 right-[5vh] -translate-y-1/2',
              'w-[35vw] h-[90vh] overflow-hidden',
              'backdrop-blur-2xl bg-[#000b] rounded-lg border border-[#fff3]',
            )}
          >
            <div className={'h-full overflow-hidden'}>{sidebar}</div>
          </div>
        </div>
      );
  }
};
