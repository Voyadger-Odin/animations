import { registerSlice } from '@/shared/lib/redux';

import * as selectors from './selectors';
import { shaderCodeSlice } from './slice';
import * as thunks from './thunks';

registerSlice([shaderCodeSlice]);

export const shaderCodeStore = {
  selectors: selectors,
  actions: {
    ...shaderCodeSlice.actions,
  },
  thunks: thunks,
};
