'use client';

import React, { useState, useRef, useCallback } from 'react';
import { UploadCloud, Image as ImageIcon, X, Star, Link as LinkIcon, Sparkles } from 'lucide-react';
import { notify } from './UIFeedback';

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
}

const PRESET_SAMPLE_IMAGES = [
  { label: 'Processor Chip', url: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=1000&auto=format&fit=crop&q=80' },
  { label: 'Neural Headset', url: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=1000&auto=format&fit=crop&q=80' },
  { label: 'Spatial Audio', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&auto=format&fit=crop&q=80' },
  { label: 'Smart Optics', url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1000&auto=format&fit=crop&q=80' },
  { label: 'Titanium Watch', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80' },
  { label: 'Mechanical Deck', url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1000&auto=format&fit=crop&q=80' },
];

export default function ImageUploader({
  images,
  onChange,
  maxImages = 6,
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [showUrlField, setShowUrlField] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // File to base64 converter
  const processFiles = useCallback((files: FileList | File[]) => {
    const validFiles = Array.from(files).filter(file => {
      if (!file.type.startsWith('image/')) {
        notify(`"${file.name}" is not an image file.`, 'error');
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        notify(`"${file.name}" exceeds 5MB size limit.`, 'error');
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    const remainingSlots = maxImages - images.length;
    if (remainingSlots <= 0) {
      notify(`Maximum ${maxImages} images allowed.`, 'error');
      return;
    }

    const filesToRead = validFiles.slice(0, remainingSlots);
    let loadedCount = 0;
    const newImages: string[] = [];

    filesToRead.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          newImages.push(result);
        }
        loadedCount++;
        if (loadedCount === filesToRead.length) {
          onChange([...images, ...newImages]);
          notify(`Added ${newImages.length} image(s) successfully!`, 'success');
        }
      };
      reader.readAsDataURL(file);
    });
  }, [images, maxImages, onChange]);

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  // Add by URL
  const handleAddUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) return;

    if (images.length >= maxImages) {
      notify(`Maximum ${maxImages} images allowed.`, 'error');
      return;
    }

    onChange([...images, trimmed]);
    setUrlInput('');
    setShowUrlField(false);
    notify('Image URL added!', 'success');
  };

  // Set cover (move to index 0)
  const handleSetCover = (index: number) => {
    if (index === 0) return;
    const copy = [...images];
    const [selected] = copy.splice(index, 1);
    copy.unshift(selected);
    onChange(copy);
    notify('Main cover image updated!', 'info');
  };

  // Remove image
  const handleRemove = (index: number) => {
    const copy = images.filter((_, i) => i !== index);
    onChange(copy);
    notify('Image removed', 'info');
  };

  return (
    <div className="space-y-4">
      {/* DRAG AND DROP ZONE */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 select-none ${
          isDragging
            ? 'border-[#F27D26] bg-[#F27D26]/10 shadow-[0_0_20px_rgba(242,125,38,0.25)] scale-[1.01]'
            : 'border-slate-300 dark:border-zinc-700 bg-slate-50/50 dark:bg-zinc-900/50 hover:border-[#F27D26]/70 hover:bg-slate-100/50 dark:hover:bg-zinc-900'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files) {
              processFiles(e.target.files);
              e.target.value = '';
            }
          }}
        />

        <div className="flex flex-col items-center justify-center gap-2">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform ${
            isDragging ? 'bg-[#F27D26] text-black scale-110' : 'bg-[#F27D26]/15 text-[#F27D26]'
          }`}>
            <UploadCloud className="w-6 h-6" />
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-800 dark:text-zinc-200">
              Drag & Drop product images here
            </span>
            <span className="text-xs text-slate-500 dark:text-zinc-400"> or </span>
            <span className="text-xs font-semibold text-[#F27D26] hover:underline">
              browse files
            </span>
          </div>

          <p className="text-[11px] text-slate-400 dark:text-zinc-500">
            Supports PNG, JPG, WebP, GIF (Max 5MB each). Up to {maxImages} images.
          </p>
        </div>
      </div>

      {/* QUICK URL OR SAMPLE PRESETS */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={() => setShowUrlField(!showUrlField)}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F27D26] hover:underline cursor-pointer"
        >
          <LinkIcon className="w-3.5 h-3.5" />
          {showUrlField ? 'Hide URL input' : '+ Add via Direct URL'}
        </button>

        <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-zinc-400">
          <Sparkles className="w-3 h-3 text-amber-500" />
          <span>Quick presets:</span>
          {PRESET_SAMPLE_IMAGES.slice(0, 3).map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                if (images.length >= maxImages) {
                  notify(`Maximum ${maxImages} images allowed`, 'error');
                  return;
                }
                onChange([...images, preset.url]);
                notify(`Added ${preset.label} sample!`, 'success');
              }}
              className="px-2 py-0.5 rounded bg-slate-200/60 dark:bg-zinc-800 hover:bg-[#F27D26]/20 hover:text-[#F27D26] transition-colors text-[10px] font-mono"
            >
              +{preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* DIRECT URL INPUT FIELD */}
      {showUrlField && (
        <form onSubmit={handleAddUrl} className="flex gap-2 animate-in fade-in slide-in-from-top-1 duration-150">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://images.unsplash.com/... or CDN link"
            className="flex-1 bg-white dark:bg-[#0A0A0B] border border-slate-300 dark:border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
          />
          <button
            type="submit"
            className="px-3 py-1.5 bg-[#F27D26] hover:bg-[#d96a1e] text-black font-semibold rounded-lg text-xs transition-colors shrink-0"
          >
            Add URL
          </button>
        </form>
      )}

      {/* THUMBNAILS GRID */}
      {images.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-zinc-400">
            <span>Uploaded Images ({images.length}/{maxImages})</span>
            <span className="text-[10px]">First image is the primary cover</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {images.map((img, idx) => (
              <div
                key={idx}
                className="group relative aspect-square rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-950 shadow-xs"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img}
                  alt={`Product view ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Primary Cover Badge */}
                {idx === 0 && (
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#F27D26] text-black text-[10px] font-bold shadow-md flex items-center gap-1 z-10">
                    <Star className="w-2.5 h-2.5 fill-black" />
                    COVER
                  </span>
                )}

                {/* Action Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemove(idx);
                      }}
                      className="p-1 rounded-full bg-rose-600/90 text-white hover:bg-rose-700 transition-colors cursor-pointer"
                      title="Remove image"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex gap-1.5">
                    {idx !== 0 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSetCover(idx);
                        }}
                        className="flex-1 py-1 rounded bg-white/20 hover:bg-white/40 text-white text-[10px] font-mono backdrop-blur-xs transition-colors"
                      >
                        Set Cover
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewImage(img);
                      }}
                      className="px-2 py-1 rounded bg-black/40 hover:bg-black/60 text-white text-[10px] font-mono backdrop-blur-xs transition-colors"
                      title="View full"
                    >
                      <ImageIcon className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FULL PREVIEW MODAL */}
      {previewImage && (
        <div
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-[99999] flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-2xl max-h-[85vh] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewImage}
              alt="High resolution preview"
              className="w-full h-full object-contain"
            />
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
