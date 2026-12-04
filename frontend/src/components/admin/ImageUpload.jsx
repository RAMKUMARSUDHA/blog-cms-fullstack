import { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, X, Link as LinkIcon, Loader2 } from 'lucide-react';
import { uploadService } from '../../services/api';
import { getImageUrl } from '../../utils/formatters';
import { useToast } from '../../context/ToastContext';

export const ImageUpload = ({ value, onChange, label = 'Featured Image' }) => {
  const [uploading, setUploading] = useState(false);
  const [mode, setMode] = useState('upload'); // 'upload' | 'url'
  const [inputUrl, setInputUrl] = useState('');
  const fileInputRef = useRef(null);
  const { showToast } = useToast();

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('Image size must be less than 5MB', 'error');
      return;
    }

    try {
      setUploading(true);
      const res = await uploadService.uploadImage(file);
      if (res.success && res.data?.url) {
        onChange(res.data.url);
        showToast('Image uploaded successfully!', 'success');
      }
    } catch (error) {
      showToast(error.message || 'Image upload failed', 'error');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleApplyUrl = () => {
    if (inputUrl.trim()) {
      onChange(inputUrl.trim());
      setInputUrl('');
      showToast('Image URL applied', 'success');
    }
  };

  const handleRemove = () => {
    onChange('');
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          {label}
        </label>
        <div className="flex items-center space-x-2 text-xs">
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`px-2 py-1 rounded-md font-semibold transition ${
              mode === 'upload' ? 'bg-slate-200 text-slate-800' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            File Upload
          </button>
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`px-2 py-1 rounded-md font-semibold transition ${
              mode === 'url' ? 'bg-slate-200 text-slate-800' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Image URL
          </button>
        </div>
      </div>

      {value ? (
        /* Preview Card */
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 group shadow-sm">
          <img
            src={getImageUrl(value)}
            alt="Preview"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-3 right-3 p-2 bg-slate-900/80 hover:bg-rose-600 text-white rounded-xl backdrop-blur-sm transition shadow-md"
            title="Remove Image"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : mode === 'upload' ? (
        /* File Upload Drop Area */
        <div
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition ${
            uploading
              ? 'border-teal-500 bg-teal-50/50'
              : 'border-slate-300 hover:border-teal-500 hover:bg-slate-50'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
          {uploading ? (
            <div className="flex flex-col items-center space-y-2 text-teal-600">
              <Loader2 className="w-8 h-8 animate-spin" />
              <p className="text-xs font-semibold">Uploading image to server...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-2 text-slate-500">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
                <UploadCloud className="w-5 h-5 text-teal-600" />
              </div>
              <p className="text-sm font-semibold text-slate-700">
                Click to upload featured image
              </p>
              <p className="text-xs text-slate-400">
                PNG, JPG, WEBP, GIF up to 5MB
              </p>
            </div>
          )}
        </div>
      ) : (
        /* URL Input Area */
        <div className="flex items-center space-x-2">
          <div className="relative flex-1">
            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="url"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>
          <button
            type="button"
            onClick={handleApplyUrl}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
};
