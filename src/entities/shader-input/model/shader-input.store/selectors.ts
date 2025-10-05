import { createBaseSelector } from '@/shared/lib/redux';

import { shaderInputSlice } from './slice';

export const shaderInputBaseSelector = createBaseSelector(shaderInputSlice);
