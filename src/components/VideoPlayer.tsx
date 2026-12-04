import {
  Maximize,
  Minimize,
  Pause,
  Play,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react'
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { cn, formatTime } from '../lib/utils'
import { loadPlaybackPrefs, savePlaybackPrefs } from '../lib/storage'

const SPEEDS = [1, 1.25, 1.5, 2] as const

export interface VideoPlayerHandle {
  seekTo: (time: number, autoplay?: boolean) => void
  getCurrentTime: () => number
  getDuration: () => number
  focus: () => void
}

interface VideoPlayerProps {
  src: string
  poster?: string
  title: string
  brandName?: string
  onTimeUpdate?: (currentTime: number, duration: number) => void
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true
  if (target.isContentEditable) return true
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'))
}

export const VideoPlayer = forwardRef<VideoPlayerHandle, VideoPlayerProps>(
  function VideoPlayer({ src, poster, title, brandName, onTimeUpdate }, ref) {
    const videoRef = useRef<HTMLVideoElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const initialPrefs = useRef(loadPlaybackPrefs())
    const [playing, setPlaying] = useState(false)
    const [current, setCurrent] = useState(0)
    const [duration, setDuration] = useState(0)
    const [volume, setVolume] = useState(initialPrefs.current.volume)
    const [muted, setMuted] = useState(initialPrefs.current.muted)
    const [speed, setSpeed] = useState<number>(initialPrefs.current.speed)
    const [fullscreen, setFullscreen] = useState(false)
    const [showControls, setShowControls] = useState(true)
    const hideTimer = useRef<number | null>(null)
    const onTimeUpdateRef = useRef(onTimeUpdate)
    const prefsRef = useRef({ volume, muted, speed })
    onTimeUpdateRef.current = onTimeUpdate
    prefsRef.current = { volume, muted, speed }

    useImperativeHandle(ref, () => ({
      seekTo(time, autoplay = true) {
        const video = videoRef.current
        if (!video) return
        const apply = () => {
          video.currentTime = time
          setCurrent(time)
          onTimeUpdateRef.current?.(time, video.duration || 0)
          if (autoplay) {
            void video.play().then(() => setPlaying(true)).catch(() => undefined)
          }
        }
        if (video.readyState >= 1) apply()
        else video.addEventListener('loadedmetadata', apply, { once: true })
      },
      getCurrentTime() {
        return videoRef.current?.currentTime ?? 0
      },
      getDuration() {
        return videoRef.current?.duration || 0
      },
      focus() {
        containerRef.current?.focus({ preventScroll: true })
      },
    }))

    // Reset timeline on lesson change; keep volume + playbackRate
    useEffect(() => {
      const video = videoRef.current
      if (!video) return
      const prefs = prefsRef.current
      video.pause()
      setPlaying(false)
      setCurrent(0)
      setDuration(0)
      onTimeUpdateRef.current?.(0, 0)
      video.load()
      video.currentTime = 0
      video.playbackRate = prefs.speed
      video.volume = prefs.volume
      video.muted = prefs.muted
    }, [src])

    useEffect(() => {
      const video = videoRef.current
      if (video) {
        video.playbackRate = speed
        video.volume = volume
        video.muted = muted
      }
      savePlaybackPrefs({ volume, muted, speed })
    }, [speed, volume, muted])

    useEffect(() => {
      const onFsChange = () => setFullscreen(Boolean(document.fullscreenElement))
      document.addEventListener('fullscreenchange', onFsChange)
      return () => document.removeEventListener('fullscreenchange', onFsChange)
    }, [])

    useEffect(() => {
      return () => {
        if (hideTimer.current) window.clearTimeout(hideTimer.current)
      }
    }, [])

    const bumpControls = () => {
      setShowControls(true)
      if (hideTimer.current) window.clearTimeout(hideTimer.current)
      hideTimer.current = window.setTimeout(() => {
        if (videoRef.current && !videoRef.current.paused) setShowControls(false)
      }, 2800)
    }

    const togglePlay = async () => {
      const video = videoRef.current
      if (!video) return
      if (video.paused) {
        await video.play()
        setPlaying(true)
      } else {
        video.pause()
        setPlaying(false)
      }
      bumpControls()
    }

    const seek = (value: number) => {
      const video = videoRef.current
      if (!video) return
      video.currentTime = value
      setCurrent(value)
      onTimeUpdate?.(value, video.duration || duration)
    }

    const toggleFullscreen = async () => {
      const el = containerRef.current
      if (!el) return
      if (!document.fullscreenElement) {
        await el.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    }

    const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if (isEditableTarget(e.target) || isEditableTarget(document.activeElement)) {
        return
      }

      if (e.key === ' ' || e.key === 'k') {
        e.preventDefault()
        void togglePlay()
      }
      if (e.key === 'f') void toggleFullscreen()
      if (e.key === 'm') setMuted((m) => !m)
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        seek(Math.min(duration, current + 5))
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        seek(Math.max(0, current - 5))
      }
    }

    const VolumeIcon = muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2

    return (
      <div
        ref={containerRef}
        className="video-player-shell group relative overflow-hidden rounded-xl bg-black shadow-lg outline-none"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseMove={bumpControls}
        onMouseLeave={() => playing && setShowControls(false)}
        role="region"
        aria-label={brandName ? `${brandName}: ${title}` : `Видеоплеер: ${title}`}
      >
        <video
          ref={videoRef}
          className="h-full w-full object-contain"
          src={src}
          poster={poster}
          playsInline
          preload="metadata"
          onClick={() => void togglePlay()}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration || 0
            setDuration(d)
            e.currentTarget.playbackRate = speed
            e.currentTarget.volume = volume
            e.currentTarget.muted = muted
            onTimeUpdate?.(e.currentTarget.currentTime, d)
          }}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime
            const d = e.currentTarget.duration || duration
            setCurrent(t)
            onTimeUpdate?.(t, d)
          }}
        />

        <div
          className={cn(
            'pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 transition-opacity',
            showControls || !playing ? 'opacity-100' : 'opacity-0',
          )}
        />

        <button
          type="button"
          onClick={() => void togglePlay()}
          className={cn(
            'absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-md transition sm:h-14 sm:w-14',
            showControls || !playing ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
          aria-label={playing ? 'Пауза' : 'Воспроизвести'}
        >
          {playing ? <Pause className="h-5 w-5 sm:h-6 sm:w-6" /> : <Play className="ml-0.5 h-5 w-5 sm:h-6 sm:w-6" />}
        </button>

        <div
          className={cn(
            'absolute inset-x-0 bottom-0 space-y-1.5 p-2.5 transition sm:space-y-2 sm:p-4',
            showControls || !playing
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-2 opacity-0',
          )}
        >
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(current, duration || current)}
            onChange={(e) => seek(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/25 accent-brand-500"
            aria-label="Прогресс видео"
          />

          <div className="flex items-center gap-1.5 text-white sm:gap-3">
            <button
              type="button"
              onClick={() => void togglePlay()}
              className="shrink-0 rounded-md p-1.5 hover:bg-white/15"
              aria-label={playing ? 'Пауза' : 'Воспроизвести'}
            >
              {playing ? <Pause className="h-4 w-4 sm:h-5 sm:w-5" /> : <Play className="h-4 w-4 sm:h-5 sm:w-5" />}
            </button>

            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="rounded-md p-1.5 hover:bg-white/15"
                aria-label={muted ? 'Включить звук' : 'Выключить звук'}
              >
                <VolumeIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setVolume(v)
                  setMuted(v === 0)
                }}
                className="hidden w-16 cursor-pointer appearance-none accent-brand-400 sm:block sm:w-20"
                aria-label="Громкость"
              />
            </div>

            <span className="min-w-0 shrink font-mono text-[11px] tabular-nums text-white/90 sm:text-sm">
              {formatTime(current)}
              <span className="text-white/50"> / </span>
              {formatTime(duration)}
            </span>

            <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
              <label className="sr-only" htmlFor="playback-speed">
                Скорость
              </label>
              <select
                id="playback-speed"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="max-w-[3.5rem] rounded-md border border-white/20 bg-black/40 px-1.5 py-1 text-[11px] text-white outline-none hover:bg-black/55 sm:max-w-none sm:px-2 sm:text-xs"
              >
                {SPEEDS.map((s) => (
                  <option key={s} value={s}>
                    {s}x
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                className="rounded-md p-1.5 hover:bg-white/15"
                aria-label={fullscreen ? 'Выйти из полноэкранного режима' : 'Полный экран'}
              >
                {fullscreen ? (
                  <Minimize className="h-4 w-4 sm:h-5 sm:w-5" />
                ) : (
                  <Maximize className="h-4 w-4 sm:h-5 sm:w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  },
)
