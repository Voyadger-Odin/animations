import { createBaseSelector } from '@/shared/lib/redux';

import { shaderCodeSlice } from './slice';

export const shaderCodeBaseSelector = createBaseSelector(shaderCodeSlice);
