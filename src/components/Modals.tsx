import { ArrowUpRight, RotateCcw, Upload, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_STATS,
  DEFAULT_VIDEOS,
  type CreatorStats,
  type VideoCategory,
  type VideoEntry,
  type VideoPlatform,
} from '../data/creatorData';
import {
  sanitizeExternalUrl,
  validateStats,
  validateVideoDraft,
} from '../utils/portfolioLogic';
import { FacebookIcon, InstagramIcon, SakuraEmblem } from './SakuraIcons';

function useEscapeClose(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);
}

interface VideoPreviewModalProps {
  video: VideoEntry | null;
  onClose: () => void;
}

export function VideoPreviewModal({
  video,
  onClose,
}: VideoPreviewModalProps) {
  useEscapeClose(Boolean(video), onClose);
  if (!video) return null;

  const safeUrl = sanitizeExternalUrl(video.videoUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D2C35]/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-card w-full max-w-xl bg-[#FFFDF9]/95 overflow-hidden reveal-section"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] w-full bg-[#FFF0F5]">
          {video.thumbnail && (
            <img
              src={video.thumbnail}
              alt={video.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video preview"
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/92 text-[#3D2C35] flex items-center justify-center shadow hover:text-[#C2185B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6F5A64]">
            <span className="inline-flex items-center gap-1 text-[#C2185B] font-medium">
              {video.platform === 'Instagram' ? (
                <InstagramIcon className="w-3.5 h-3.5" />
              ) : (
                <FacebookIcon className="w-3.5 h-3.5" />
              )}
              {video.platform}
            </span>
            <span aria-hidden="true">·</span>
            <span>{video.category}</span>
          </div>

          <h3
            id="video-modal-title"
            className="font-serif-display text-2xl font-semibold text-[#3D2C35]"
          >
            {video.title}
          </h3>
          <p className="text-sm text-[#6F5A64] leading-relaxed">
            {video.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {safeUrl && (
              <a
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sakura min-h-[42px] inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C2185B] text-white text-sm font-semibold hover:bg-[#a9154f]"
              >
                <span>Watch on {video.platform}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface EditStatsModalProps {
  isOpen: boolean;
  stats: CreatorStats;
  onSave: (nextStats: CreatorStats) => void;
  onClose: () => void;
}

export function EditStatsModal({
  isOpen,
  stats,
  onSave,
  onClose,
}: EditStatsModalProps) {
  const [draft, setDraft] = useState<CreatorStats>(stats);
  const [errors, setErrors] = useState<Partial<Record<keyof CreatorStats, string>>>({});

  useEffect(() => {
    if (isOpen) {
      setDraft(stats);
      setErrors({});
    }
  }, [isOpen, stats]);

  useEscapeClose(isOpen, onClose);
  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateStats(draft);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    onSave(result.normalized);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-stats-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D2C35]/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-card w-full max-w-md bg-[#FFFDF9]/95 p-6 sm:p-7 reveal-section"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C2185B]">
              <SakuraEmblem className="w-4 h-4" />
              <span>Editable Metrics</span>
            </div>
            <h3
              id="edit-stats-title"
              className="font-serif-display text-2xl font-semibold text-[#3D2C35] mt-1"
            >
              Update Audience Figures
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit stats modal"
            className="w-9 h-9 rounded-full hover:bg-[#FFF0F5] flex items-center justify-center text-[#6F5A64]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="input-ig-followers"
              className="block text-sm font-medium text-[#3D2C35] mb-1"
            >
              Instagram Followers
            </label>
            <input
              id="input-ig-followers"
              type="text"
              value={draft.instagramFollowers}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, instagramFollowers: e.target.value }))
              }
              className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#FFB7C5] text-sm text-[#3D2C35] focus:outline-none focus:ring-2 focus:ring-[#C2185B]"
            />
            {errors.instagramFollowers && (
              <p className="text-xs text-[#C2185B] mt-1">
                {errors.instagramFollowers}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="input-fb-followers"
              className="block text-sm font-medium text-[#3D2C35] mb-1"
            >
              Facebook Followers
            </label>
            <input
              id="input-fb-followers"
              type="text"
              value={draft.facebookFollowers}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, facebookFollowers: e.target.value }))
              }
              className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#FFB7C5] text-sm text-[#3D2C35] focus:outline-none focus:ring-2 focus:ring-[#C2185B]"
            />
            {errors.facebookFollowers && (
              <p className="text-xs text-[#C2185B] mt-1">
                {errors.facebookFollowers}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="input-views"
              className="block text-sm font-medium text-[#3D2C35] mb-1"
            >
              Reported Video Views
            </label>
            <input
              id="input-views"
              type="text"
              value={draft.reportedVideoViews}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, reportedVideoViews: e.target.value }))
              }
              className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#FFB7C5] text-sm text-[#3D2C35] focus:outline-none focus:ring-2 focus:ring-[#C2185B]"
            />
            {errors.reportedVideoViews && (
              <p className="text-xs text-[#C2185B] mt-1">
                {errors.reportedVideoViews}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
            <button
              type="button"
              onClick={() => {
                setDraft(DEFAULT_STATS);
                setErrors({});
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6F5A64] hover:text-[#C2185B]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset defaults</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] px-4 rounded-full text-sm font-medium text-[#6F5A64] hover:bg-[#FFF0F5]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-sakura min-h-[40px] px-5 rounded-full bg-[#C2185B] text-white text-sm font-semibold hover:bg-[#a9154f]"
              >
                Save stats
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ManageVideoModalProps {
  isOpen: boolean;
  videos: VideoEntry[];
  initialVideo: VideoEntry | null;
  onSaveVideos: (nextVideos: VideoEntry[]) => void;
  onClose: () => void;
}

export function ManageVideoModal({
  isOpen,
  videos,
  initialVideo,
  onSaveVideos,
  onClose,
}: ManageVideoModalProps) {
  const [selectedId, setSelectedId] = useState<string>('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] =
    useState<Exclude<VideoCategory, 'All'>>('Instagram Reels');
  const [platform, setPlatform] = useState<VideoPlatform>('Instagram');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [errors, setErrors] = useState<{
    title?: string;
    description?: string;
    videoUrl?: string;
  }>({});
  const thumbInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const target = initialVideo ?? videos[0];
    if (!target) return;
    setSelectedId(target.id);
    setTitle(target.title);
    setDescription(target.description);
    setCategory(target.category);
    setPlatform(target.platform);
    setVideoUrl(target.videoUrl);
    setThumbnail(target.thumbnail);
    setErrors({});
  }, [isOpen, initialVideo, videos]);

  useEscapeClose(isOpen, onClose);
  if (!isOpen) return null;

  const loadSlot = (slotId: string) => {
    const found = videos.find((v) => v.id === slotId);
    if (!found) return;
    setSelectedId(found.id);
    setTitle(found.title);
    setDescription(found.description);
    setCategory(found.category);
    setPlatform(found.platform);
    setVideoUrl(found.videoUrl);
    setThumbnail(found.thumbnail);
    setErrors({});
  };

  const handleThumbUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setThumbnail(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateVideoDraft({ title, description, videoUrl });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const updated = videos.map((item) =>
      item.id === selectedId
        ? {
            ...item,
            title: title.trim(),
            description: description.trim(),
            category,
            platform,
            videoUrl: validation.safeUrl,
            thumbnail,
            isPlaceholder: !validation.safeUrl,
            durationLabel: validation.safeUrl
              ? `Open on ${platform}`
              : 'Replace with video link',
          }
        : item
    );

    onSaveVideos(updated);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="manage-video-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D2C35]/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-card w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FFFDF9]/95 p-6 sm:p-7 reveal-section"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-medium text-[#C2185B]">Showcase Editor</p>
            <h3
              id="manage-video-title"
              className="font-serif-display text-2xl font-semibold text-[#3D2C35] mt-0.5"
            >
              Customize Video Slot
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customize showcase modal"
            className="w-9 h-9 rounded-full hover:bg-[#FFF0F5] flex items-center justify-center text-[#6F5A64]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="select-video-slot"
              className="block text-sm font-medium text-[#3D2C35] mb-1"
            >
              Choose slot
            </label>
            <select
              id="select-video-slot"
              value={selectedId}
              onChange={(e) => loadSlot(e.target.value)}
              className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#FFB7C5] text-sm text-[#3D2C35] focus:outline-none focus:ring-2 focus:ring-[#C2185B]"
            >
              {videos.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.title} ({v.platform})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="video-platform-select"
                className="block text-sm font-medium text-[#3D2C35] mb-1"
              >
                Platform
              </label>
              <select
                id="video-platform-select"
                value={platform}
                onChange={(e) => setPlatform(e.target.value as VideoPlatform)}
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#FFB7C5] text-sm text-[#3D2C35] focus:outline-none focus:ring-2 focus:ring-[#C2185B]"
              >
                <option value="Instagram">Instagram</option>
                <option value="Facebook">Facebook</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="video-category-select"
                className="block text-sm font-medium text-[#3D2C35] mb-1"
              >
                Category
              </label>
              <select
                id="video-category-select"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as Exclude<VideoCategory, 'All'>)
                }
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#FFB7C5] text-sm text-[#3D2C35] focus:outline-none focus:ring-2 focus:ring-[#C2185B]"
              >
                <option value="Instagram Reels">Instagram Reels</option>
                <option value="Facebook Vlogs">Facebook Vlogs</option>
                <option value="Daily Life">Daily Life</option>
                <option value="Lifestyle">Lifestyle</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="video-title-input"
              className="block text-sm font-medium text-[#3D2C35] mb-1"
            >
              Title
            </label>
            <input
              id="video-title-input"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#FFB7C5] text-sm text-[#3D2C35] focus:outline-none focus:ring-2 focus:ring-[#C2185B]"
            />
            {errors.title && (
              <p className="text-xs text-[#C2185B] mt-1">{errors.title}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="video-desc-input"
              className="block text-sm font-medium text-[#3D2C35] mb-1"
            >
              Short description
            </label>
            <textarea
              id="video-desc-input"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 rounded-xl bg-white border border-[#FFB7C5] text-sm text-[#3D2C35] focus:outline-none focus:ring-2 focus:ring-[#C2185B]"
            />
            {errors.description && (
              <p className="text-xs text-[#C2185B] mt-1">{errors.description}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="video-url-input"
              className="block text-sm font-medium text-[#3D2C35] mb-1"
            >
              Real video URL (optional)
            </label>
            <input
              id="video-url-input"
              type="url"
              placeholder="https://www.instagram.com/reel/..."
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-[#FFB7C5] text-sm text-[#3D2C35] focus:outline-none focus:ring-2 focus:ring-[#C2185B]"
            />
            {errors.videoUrl && (
              <p className="text-xs text-[#C2185B] mt-1">{errors.videoUrl}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={thumbInputRef}
              type="file"
              accept="image/*"
              onChange={handleThumbUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => thumbInputRef.current?.click()}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF0F5] border border-[#FFB7C5] text-xs font-semibold text-[#C2185B]"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload thumbnail</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onSaveVideos(DEFAULT_VIDEOS);
                onClose();
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#6F5A64] hover:text-[#C2185B]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restore placeholder slots</span>
            </button>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#FFB7C5]/35">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-4 rounded-full text-sm font-medium text-[#6F5A64] hover:bg-[#FFF0F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-sakura min-h-[40px] px-5 rounded-full bg-[#C2185B] text-white text-sm font-semibold hover:bg-[#a9154f]"
            >
              Save slot
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
