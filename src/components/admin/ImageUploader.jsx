import { useRef, useState } from 'react';
import { UploadCloud, X, Loader2 } from 'lucide-react';
import * as uploadApi from '../../api/upload.js';

// Uploads images to Cloudinary via the backend and reports back an array
// of URLs. Used inside admin forms for Projects, Team, Testimonials.
export default function ImageUploader({ images = [], onChange, multiple = true }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFiles = async (fileList) => {
    setUploading(true);
    setError('');
    try {
      const files = Array.from(fileList);
      const uploaded = [];
      for (const file of files) {
        const res = await uploadApi.uploadImage(file);
        uploaded.push(res.url);
      }
      onChange(multiple ? [...images, ...uploaded] : uploaded);
    } catch (err) {
      setError(err?.response?.data?.message || 'Upload failed. Check your connection and try again.');
    } finally {
      setUploading(false);
    }
  };

  const removeAt = (idx) => {
    onChange(images.filter((_, i) => i !== idx));
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        {images.map((url, i) => (
          <div key={i} className="relative h-24 w-24 rounded-lg overflow-hidden group">
            <img src={url} alt={`upload ${i}`} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => removeAt(i)}
              className="absolute top-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink/80 text-paper opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X size={12} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="h-24 w-24 rounded-lg border-2 border-dashed border-charcoal/20 flex flex-col items-center justify-center gap-1 text-graphite hover:border-bronze hover:text-bronze transition-colors"
        >
          {uploading ? <Loader2 size={18} className="animate-spin" /> : <UploadCloud size={18} />}
          <span className="text-[10px] font-mono uppercase">{uploading ? 'Uploading' : 'Add'}</span>
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        className="hidden"
        onChange={(e) => e.target.files?.length && handleFiles(e.target.files)}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
