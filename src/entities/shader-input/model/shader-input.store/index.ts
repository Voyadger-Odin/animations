import { registerSlice } from '@/shared/lib/redux';

import * as selectors from './selectors';
import { shaderInputSlice } from './slice';
import * as thunks from './thunks';

registerSlice([shaderInputSlice]);

export const shaderInputStore = {
  selectors: selectors,
  actions: {
    ...shaderInputSlice.actions,
  },
  thunks: thunks,
};
