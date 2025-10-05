import { shaderCodeStore } from '@/entities/shader-code';
import { useAppDispatch, useAppSelector } from '@/shared/lib/redux';
import { CodeEditor } from '@/widgets/code-editor';

export const ShaderCodeTab = () => {
  const dispatch = useAppDispatch();
  const shaderCode = useAppSelector(shaderCodeStore.selectors.shaderCodeBaseSelector);

  const handleInputShader = (code: string) => {
    dispatch(shaderCodeStore.thunks.setShaderCode(code));
  };

  return (
    <div className={'w-full h-full'}>
      <CodeEditor value={shaderCode.code} onChange={handleInputShader} />
    </div>
  );
};
