'use client';

import { useRef, useState } from 'react';
import { ImagePlus } from 'lucide-react';

export function ImageUploader({
  onFile,
  file,
  id = 'creator-image',
  onSample,
  sampleLabel = 'Try sample image',
  dropLabel = 'Drop an image here or choose a file',
  formatsLabel = 'PNG, JPG, WebP, and other browser-readable image formats',
}) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  function selectFile(nextFile) {
    if (nextFile && nextFile.type.startsWith('image/')) onFile(nextFile);
  }

  function handleChange(event) {
    selectFile(event.target.files?.[0]);
    event.target.value = '';
  }

  return (
    <div>
      <div
        onDragEnter={(event) => { event.preventDefault(); setDragging(true); }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false); }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          selectFile(event.dataTransfer.files?.[0]);
        }}
      >
        <input ref={inputRef} id={id} type="file" accept="image/*" className="sr-only" onChange={handleChange} />
        <label htmlFor={id} className={`flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-8 text-center transition-colors focus-within:ring-2 focus-within:ring-[#E60023] ${dragging ? 'border-[#E60023] bg-[#E60023]/10' : 'border-white/20 bg-[#141418] hover:border-white/40'}`}>
          <ImagePlus aria-hidden="true" className="size-8 text-[#FF7182]" />
          <span className="mt-3 text-sm font-semibold text-white">{file ? file.name : dropLabel}</span>
          <span className="mt-1 text-xs text-zinc-500">{formatsLabel}</span>
        </label>
      </div>
      {onSample && (
        <button
          type="button"
          onClick={onSample}
          className="mt-3 inline-flex min-h-10 items-center justify-center rounded-lg border border-white/15 px-3 text-xs font-semibold text-zinc-200 hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60023]"
        >
          {sampleLabel}
        </button>
      )}
    </div>
  );
}
