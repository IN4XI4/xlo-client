import { useRef } from 'react'
import { SelectTypeForm } from './SelectTypeForm';
import { AudioPlayer } from '../../audio/AudioPlayer';
import { AudioIcon } from '../../illustrations/icons/block_types/AudioIcon';
import { isFileTooLarge } from '../../../utils/fileSize';


export function AudioForm({ cardIndex, blockIndex, register, globalSoftskill, showTypeSelector,
  value, onSelect, imagePreviews, setImagePreviews, setValue
}) {
  const color = globalSoftskill?.color || "#3DB1FF";
  const audioKey = `cards.${cardIndex}.blocks.${blockIndex}.audio`;
  const audioPreview = imagePreviews[audioKey];
  const fileInputRef = useRef(null);

  const reg = register(`cards.${cardIndex}.blocks.${blockIndex}.content`);

  const autosize = (el) => {
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file || isFileTooLarge(file)) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreviews(prev => ({
        ...prev,
        [audioKey]: reader.result
      }));
      setValue(audioKey, file, {
        shouldDirty: true,
        shouldTouch: true
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className='p-3 bg-gray-50 shadow rounded-2xl border-[4px]' style={{ borderColor: color }}>
      <div className='flex justify-center py-3'>
        {audioPreview ? (
          <div className='flex items-center justify-center gap-3 w-full'>
            <AudioPlayer src={audioPreview} className="w-full sm:max-w-md" />
            <button type="button" aria-label="Change audio" title="Change audio"
              onClick={() => fileInputRef.current?.click()}
              className='shrink-0 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition'>
              <AudioIcon className="w-10 h-10" />
            </button>
          </div>
        ) : (
          <div className='flex flex-col items-center'>
            <button type="button" aria-label="Add audio" title="Add audio"
              onClick={() => fileInputRef.current?.click()}
              className='rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition'>
              <AudioIcon className="w-14 h-14" />
            </button>
            <div className='text-xs text-gray-400 mt-2'>Click to add an audio *</div>
          </div>
        )}
        <input ref={fileInputRef} type="file" accept="audio/*" className="hidden" onChange={handleFileChange} />
      </div>
      <div className='border-t-2 pt-2' style={{ borderColor: color }}>
        <textarea
          placeholder="Insert content here"
          {...reg}
          ref={(el) => {
            reg.ref(el);
            if (!el) return;
            requestAnimationFrame(() => autosize(el));
          }}
          className="w-full bg-transparent border-none focus:outline-none focus:ring-0 focus:shadow-none py-1"
          rows={3}
          onInput={(e) => {
            e.target.style.height = "auto";
            e.target.style.height = `${e.target.scrollHeight}px`;
          }}
        />
      </div>

      {showTypeSelector &&
        <div className='text-gray-500 pb-1 border-t-2 border-gray-200'>
          <SelectTypeForm value={value} onSelect={onSelect} size='small' />
        </div>}
    </div>
  )
}
