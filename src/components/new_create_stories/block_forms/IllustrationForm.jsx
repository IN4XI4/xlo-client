import React from 'react'
import { SelectTypeForm } from './SelectTypeForm';
import { isFileTooLarge } from '../../../utils/fileSize';


export function IllustrationForm({ cardIndex, blockIndex, register, errors, globalMentor, globalSoftskill, showTypeSelector,
  value, onSelect, imagePreviews, setImagePreviews, setValue, getValues
}) {
  const color = globalSoftskill?.color || "#3DB1FF";
  const name = `cards.${cardIndex}.blocks.${blockIndex}.content`;

  const reg = register(name, { required: "Content is required" });

  const autosize = (el) => {
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  const handleAddImage = () => {
    const fieldPath = `cards.${cardIndex}.blocks.${blockIndex}.image`;
    const fileInput = document.querySelector(`input[name='${fieldPath}']`);
    if (fileInput) {
      fileInput.click();
      fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file && isFileTooLarge(file)) {
          const previousValue = getValues(fieldPath);
          event.target.value = '';
          // react-hook-form's onChange runs after this listener and overwrites the field
          setTimeout(() => setValue(fieldPath, previousValue));
          return;
        }
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
            const fileData = reader.result;
            setImagePreviews(prev => ({
              ...prev,
              [`cards.${cardIndex}.blocks.${blockIndex}.image`]: fileData
            }));
            setValue(`cards.${cardIndex}.blocks.${blockIndex}.image`, file, {
              shouldDirty: true,
              shouldTouch: true
            });
          };
          reader.readAsDataURL(file);
        } else {
          console.warn("No file selected.");
        }
      }, { once: true });
    } else {
      console.error("File input not found.");
    }
  };

  return (
    <div className='p-3 bg-gray-50 shadow rounded-2xl border-[4px]' style={{ borderColor: color }}>
      <div className=''>
        {imagePreviews[`cards.${cardIndex}.blocks.${blockIndex}.image`] ? (
          <div className='flex items-center justify-center py-3'>
            <img
              src={imagePreviews[`cards.${cardIndex}.blocks.${blockIndex}.image`]}
              alt="Preview"
              className='max-h-[400px] rounded-lg cursor-pointer'
              onClick={handleAddImage}
            />
          </div>
        ) : (
          <div className='h-[300px] flex justify-center items-center text-gray-500 my-2 bg-gray-200 rounded-t-lg cursor-pointer'
            onClick={handleAddImage}>
            Insert image here *
          </div>
        )}
        <div className='border-t-2 pt-2' style={{ borderColor: color }}>
          <textarea
            placeholder="Insert content here *"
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
          {errors.cards?.blocks?.content && (
            <p className="text-red-500 text-sm mt-1">{errors.cards?.blocks?.content.message}</p>
          )}
        </div>

      </div>

      {showTypeSelector &&
        <div className='text-gray-500 pb-1 border-t-2 border-gray-200'>
          <SelectTypeForm value={value} onSelect={onSelect} size='small' />
        </div>}
      <div>
      </div>
    </div>
  )
}
