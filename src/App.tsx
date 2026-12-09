import React, { useState, useEffect, useRef } from 'react'
import {
  PanelLeft, Plus, MessagesSquare, Settings,
  Code2, Palette, Download, ChevronDown,
  X, Pen, GraduationCap, Coffee,
  Activity, ArrowUpDown, Bell, Ghost,
  Check, Info, ChevronRight, Terminal,
  Copy, Play, ThumbsUp, ThumbsDown, RotateCw,
  Search, ArrowLeft, Star, MoreHorizontal, ChevronLeft
} from 'lucide-react'

// ─── SVG Primitives ──────────────────────────────────────────────────────────

function AppleLogo() {
  return (
    <svg viewBox="0 0 384 512" fill="#fff" style={{ width: 14, height: 16, display: 'block' }}>
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-162c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
    </svg>
  )
}

/** Google Gemini multicolor four-point star */
function GeminiIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <defs>
        <linearGradient id="gemini-grad" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4796E3" />
          <stop offset="0.45" stopColor="#9177C7" />
          <stop offset="0.7" stopColor="#D56F76" />
          <stop offset="1" stopColor="#F4B400" />
        </linearGradient>
      </defs>
      <path
        fill="url(#gemini-grad)"
        d="M12 1.5c.4 4.7.8 6.8 2.2 8.3 1.5 1.4 3.6 1.8 8.3 2.2-4.7.4-6.8.8-8.3 2.2-1.4 1.5-1.8 3.6-2.2 8.3-.4-4.7-.8-6.8-2.2-8.3-1.5-1.4-3.6-1.8-8.3-2.2 4.7-.4 6.8-.8 8.3-2.2 1.4-1.5 1.8-3.6 2.2-8.3z"
      />
    </svg>
  )
}

// ─── Live clock hook ──────────────────────────────────────────────────────────

function useClockTime(): string {
  const [time, setTime] = useState('')
  useEffect(() => {
    const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
    const MON  = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    function tick() {
      const d = new Date()
      let h = d.getHours()
      const ampm = h >= 12 ? 'PM' : 'AM'
      h = h % 12 || 12
      const m = String(d.getMinutes()).padStart(2, '0')
      setTime(`${DAYS[d.getDay()]} ${MON[d.getMonth()]} ${d.getDate()}  ${h}:${m}\u202f${ampm}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

// ─── Mobile breakpoint hook (< 768px, matches Tailwind md) ────────────────────

function useIsMobile() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const fn = () => setM(mq.matches)
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])
  return m
}

const CLAUDE_SYMBOL_PATH = "m19.6 66.5 19.7-11 .3-1-.3-.5h-1l-3.3-.2-11.2-.3L14 53l-9.5-.5-2.4-.5L0 49l.2-1.5 2-1.3 2.9.2 6.3.5 9.5.6 6.9.4L38 49.1h1.6l.2-.7-.5-.4-.4-.4L29 41l-10.6-7-5.6-4.1-3-2-1.5-2-.6-4.2 2.7-3 3.7.3.9.2 3.7 2.9 8 6.1L37 36l1.5 1.2.6-.4.1-.3-.7-1.1L33 25l-6-10.4-2.7-4.3-.7-2.6c-.3-1-.4-2-.4-3l3-4.2L28 0l4.2.6L33.8 2l2.6 6 4.1 9.3L47 29.9l2 3.8 1 3.4.3 1h.7v-.5l.5-7.2 1-8.7 1-11.2.3-3.2 1.6-3.8 3-2L61 2.6l2 2.9-.3 1.8-1.1 7.7L59 27.1l-1.5 8.2h.9l1-1.1 4.1-5.4 6.9-8.6 3-3.5L77 13l2.3-1.8h4.3l3.1 4.7-1.4 4.9-4.4 5.6-3.7 4.7-5.3 7.1-3.2 5.7.3.4h.7l12-2.6 6.4-1.1 7.6-1.3 3.5 1.6.4 1.6-1.4 3.4-8.2 2-9.6 2-14.3 3.3-.2.1.2.3 6.4.6 2.8.2h6.8l12.6 1 3.3 2 1.9 2.7-.3 2-5.1 2.6-6.8-1.6-16-3.8-5.4-1.3h-.8v.4l4.6 4.5 8.3 7.5L89 80.1l.5 2.4-1.3 2-1.4-.2-9.2-7-3.6-3-8-6.8h-.5v.7l1.8 2.7 9.8 14.7.5 4.5-.7 1.4-2.6 1-2.7-.6-5.8-8-6-9-4.7-8.2-.5.4-2.9 30.2-1.3 1.5-3 1.2-2.5-2-1.4-3 1.4-6.2 1.6-8 1.3-6.4 1.2-7.9.7-2.6v-.2H49L43 72l-9 12.3-7.2 7.6-1.7.7-3-1.5.3-2.8L24 86l10-12.8 6-7.9 4-4.6-.1-.5h-.3L17.2 77.4l-4.7.6-2-2 .2-3 1-1 8-5.5Z"

function ClaudeAsterisk({ size = 40, color = '#c96442' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path d={CLAUDE_SYMBOL_PATH} fill={color} />
    </svg>
  )
}

/** Tiny inline asterisk for sidebar logo / tab favicons */
function MiniAsterisk({ size = 10, color = '#c96442' }: { size?: number; color?: string }) {
  return <ClaudeAsterisk size={size} color={color} />
}

/** Projects sidebar icon — trapezoid tray (wider top, narrower bottom) */
/** Small colored square favicon */
function Favicon({ bg, text, textColor = '#fff', size = 14 }: { bg: string; text: string; textColor?: string; size?: number }) {
  return (
    <span style={{ width: size, height: size, background: bg, borderRadius: 2, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.55, color: textColor, fontWeight: 700, flexShrink: 0 }}>
      {text}
    </span>
  )
}

// ─── Now Playing widget ───────────────────────────────────────────────────────

const NP_TRACK = {
  title: 'Three Little Birds',
  artist: 'Bob Marley & The Wailers',
  album: 'Legend - The Best of Bob Marley & The Wailers',
  cover: '/legend-bob-marley.jpeg',
  duration: 180,
}

function fmtTime(s: number) {
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, '0')}`
}

function NowPlaying({ open, playing, elapsed, duration, onToggle, onSeek }: {
  open: boolean
  playing: boolean
  elapsed: number
  duration: number
  onToggle: () => void
  onSeek: (frac: number) => void
}) {
  const barRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()
  if (!open) return null
  const pct = duration > 0 ? Math.min(100, (elapsed / duration) * 100) : 0
  // On mobile the menu-bar button sits near the right edge, so anchor the card
  // to the viewport (fixed, full-width minus margins) instead of the button.
  const posStyle: React.CSSProperties = isMobile
    ? { position: 'fixed', top: 39, left: 12, right: 12, width: 'auto', zIndex: 80 }
    : { position: 'absolute', top: 'calc(100% + 9px)', left: 0, width: 320, zIndex: 80 }
  const seek = (e: React.MouseEvent) => {
    const el = barRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    onSeek(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)))
  }
  const ctrlBtn: React.CSSProperties = {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: 'none', background: 'transparent', color: 'rgba(225,225,228,0.92)', cursor: 'pointer', padding: 0,
  }
  return (
    <div
      style={{
        ...posStyle,
        borderRadius: 16, padding: 13,
        display: 'flex', alignItems: 'center', gap: 12,
        background: 'rgba(28,28,30,0.9)',
        backdropFilter: 'blur(40px) saturate(1.8)',
        WebkitBackdropFilter: 'blur(40px) saturate(1.8)',
        border: '0.5px solid rgba(255,255,255,0.12)',
        boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
        color: '#fff', cursor: 'default',
      }}
      onMouseDown={(e) => e.stopPropagation()}
    >
      {/* Album art */}
      <img
        src={NP_TRACK.cover}
        alt={NP_TRACK.album}
        draggable={false}
        style={{ width: 62, height: 62, borderRadius: 9, objectFit: 'cover', flexShrink: 0, boxShadow: '0 6px 16px rgba(0,0,0,0.45)' }}
      />
      {/* Info + controls */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, letterSpacing: '.1px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {NP_TRACK.title}
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: 1 }}>
            {NP_TRACK.artist}
          </div>
        </div>
        {/* Progress */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <div
            ref={barRef}
            onClick={seek}
            style={{ position: 'relative', height: 3.5, borderRadius: 4, background: 'rgba(255,255,255,0.2)', cursor: 'pointer' }}
          >
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, borderRadius: 4, background: '#fff' }} />
            <div style={{ position: 'absolute', left: `${pct}%`, top: '50%', width: 9, height: 9, borderRadius: '50%', background: '#fff', transform: 'translate(-50%,-50%)', boxShadow: '0 1px 4px rgba(0,0,0,0.4)' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9.5, color: 'rgba(255,255,255,0.5)', fontVariantNumeric: 'tabular-nums' }}>
            <span>{fmtTime(elapsed)}</span>
            <span>{fmtTime(duration)}</span>
          </div>
        </div>
        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, marginTop: 1 }}>
          <button style={ctrlBtn} aria-label="Rewind">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11 6v12l-8.5-6zM21 6v12l-8.5-6z"/></svg>
          </button>
          <button style={ctrlBtn} onClick={onToggle} aria-label={playing ? 'Pause' : 'Play'}>
            {playing
              ? <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
              : <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l11 7-11 7z"/></svg>}
          </button>
          <button style={ctrlBtn} aria-label="Fast forward">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 6v12l8.5-6zM13 6v12l8.5-6z"/></svg>
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── macOS Menu Bar ───────────────────────────────────────────────────────────

const IC: React.CSSProperties = { display:'flex', alignItems:'center', justifyContent:'center', color:'#fff' }

function MacMenuBar() {
  const clock = useClockTime()
  const isMobile = useIsMobile()
  const audioRef = useRef<HTMLAudioElement>(null)
  const [npOpen, setNpOpen] = useState(false)
  const [npPlaying, setNpPlaying] = useState(false)
  const [npElapsed, setNpElapsed] = useState(0)
  const [npDuration, setNpDuration] = useState(NP_TRACK.duration)
  const togglePlay = () => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) { a.play(); setNpPlaying(true) }
    else { a.pause(); setNpPlaying(false) }
  }
  const openWidget = () => {
    setNpOpen((o) => {
      const next = !o
      const a = audioRef.current
      if (next && a && a.paused) { a.play(); setNpPlaying(true) }
      return next
    })
  }
  const seekTo = (frac: number) => {
    const a = audioRef.current
    const dur = a?.duration || npDuration
    const t = frac * dur
    if (a) a.currentTime = t
    setNpElapsed(t)
  }
  return (
    <div style={{
      flexShrink: 0, height: 30, zIndex: 50, overflow: 'visible',
      display: 'flex', alignItems: 'center', padding: isMobile ? '0 8px' : '0 12px 0 16px', color: '#fff',
      background: 'rgba(0,0,0,0.28)',
      backdropFilter: 'blur(28px) saturate(1.6)',
      WebkitBackdropFilter: 'blur(28px) saturate(1.6)',
      borderBottom: '0.5px solid rgba(255,255,255,0.08)',
      userSelect: 'none',
    }}>
      {/* Left */}
      <div style={{ display:'flex', alignItems:'center', gap:16 }}>
        <AppleLogo />
        <span style={{ fontWeight:700, fontSize:14, letterSpacing:'.1px' }}>Chrome</span>
      </div>
      {/* Right */}
      <div style={{ marginLeft:'auto', display:'flex', alignItems:'center', gap: isMobile ? 10 : 15 }}>
        {/* Media play */}
        <span style={{ ...IC, position: 'relative' }}>
          <button
            onClick={openWidget}
            aria-label="Now Playing"
            style={{ ...IC, border: 'none', background: 'transparent', padding: 0, cursor: 'pointer' }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7">
              <circle cx="12" cy="12" r="9"/>
              <path d="M10 8.5l6 3.5-6 3.5z" fill="#fff" stroke="none"/>
            </svg>
          </button>
          <audio
            ref={audioRef}
            src="/three-little-birds.mp3"
            preload="metadata"
            onLoadedMetadata={(e) => setNpDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => setNpElapsed(e.currentTarget.currentTime)}
            onPlay={() => setNpPlaying(true)}
            onPause={() => setNpPlaying(false)}
            onEnded={() => setNpPlaying(false)}
          />
          <NowPlaying
            open={npOpen}
            playing={npPlaying}
            elapsed={npElapsed}
            duration={npDuration}
            onToggle={togglePlay}
            onSeek={seekTo}
          />
        </span>
        {!isMobile && (
          <>
            {/* A box (input source) */}
            <span style={{ width:21, height:18, borderRadius:5, background:'#f2f2f2', color:'#1d1d1f',
              display:'flex', alignItems:'center', justifyContent:'center', fontWeight:600, fontSize:12 }}>
              A
            </span>
            {/* Do Not Disturb moon */}
            <span style={IC}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>
              </svg>
            </span>
            {/* Battery charging */}
            <span style={IC}>
              <svg width="27" height="16" viewBox="0 0 34 18" fill="none">
                <rect x="1" y="3" width="27" height="12" rx="3.2" stroke="#fff" strokeWidth="1.4" opacity=".55"/>
                <rect x="3" y="5" width="14" height="8" rx="1.5" fill="#fff"/>
                <path d="M19 4.5l-3.5 4.8h2.6L17 13.5l4.2-5.4h-2.7z" fill="#fff"/>
                <rect x="30" y="6.5" width="2.2" height="5" rx="1.1" fill="#fff" opacity=".55"/>
              </svg>
            </span>
            {/* Wi-Fi */}
            <span style={IC}>
              <svg width="19" height="15" viewBox="0 0 24 18" fill="#fff">
                <path d="M12 4.2c3.7 0 7.1 1.5 9.6 3.9.5.5.5 1.2.1 1.7-.5.5-1.2.5-1.7.1A11.1 11.1 0 0 0 12 6.6 11.1 11.1 0 0 0 4 9.9c-.5.4-1.3.4-1.7-.1-.4-.5-.4-1.2.1-1.7C4.9 5.7 8.3 4.2 12 4.2z"/>
                <path d="M12 9c2.1 0 4.1.8 5.6 2.3.5.5.5 1.2 0 1.7s-1.2.5-1.7 0A5.6 5.6 0 0 0 12 11.4a5.6 5.6 0 0 0-3.9 1.6c-.5.5-1.2.5-1.7 0s-.5-1.2 0-1.7A8 8 0 0 1 12 9z"/>
                <circle cx="12" cy="15" r="1.7"/>
              </svg>
            </span>
            {/* Spotlight search */}
            <span style={IC}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round">
                <circle cx="10.5" cy="10.5" r="6.5"/>
                <path d="M15.5 15.5L21 21"/>
              </svg>
            </span>
            {/* Control Centre — two pill sliders */}
            <span style={IC}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="4.5"  width="16" height="6.2" rx="3.1" stroke="#fff" strokeWidth="1.4"/>
                <circle cx="16.5" cy="7.6"  r="1.7" fill="#fff"/>
                <rect x="4" y="13.3" width="16" height="6.2" rx="3.1" stroke="#fff" strokeWidth="1.4"/>
                <circle cx="7.5"  cy="16.4" r="1.7" fill="#fff"/>
              </svg>
            </span>
          </>
        )}
        {/* Live clock */}
        <span style={{ fontSize:13.5, letterSpacing:'.2px', whiteSpace:'nowrap' }}>{clock}</span>
      </div>
    </div>
  )
}

// ─── Chrome Tab Strip ────────────────────────────────────────────────────────

function ChromeTabStrip({ onClose, onMinimize, onMaximize, onDragStart }: { onClose: () => void; onMinimize: () => void; onMaximize: () => void; onDragStart?: (e: React.MouseEvent) => void }) {
  const isMobile = useIsMobile()
  const dot = (bg: string): React.CSSProperties => ({ width:12, height:12, borderRadius:'50%', background:bg, display:'block', border:'none', padding:0, cursor:'pointer' })
  return (
    <div onMouseDown={onDragStart} style={{ background:'#1d1d1f', height:42, display:'flex', alignItems:'flex-end', padding: isMobile ? '0 4px' : '0 8px', flexShrink:0, userSelect:'none', cursor: onDragStart ? 'grab' : undefined }}>
      {/* Traffic lights */}
      <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 16px 0 6px', height:42 }}>
        <button onClick={onClose} aria-label="Close" style={dot('#ff5f57')}/>
        <button onClick={onMinimize} aria-label="Minimize" style={dot('#febc2e')}/>
        <button onClick={onMaximize} aria-label="Maximize" style={dot('#28c840')}/>
      </div>

      {/* Single active tab */}
      <div style={{ display:'flex', alignItems:'flex-end', height:42 }}>
        <div className="chrome-tab-v2">
          {/* 12-spoke Claude asterisk favicon */}
          <span style={{ width:16, height:16, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <svg width="15" height="15" viewBox="0 0 100 100">
              <path d={CLAUDE_SYMBOL_PATH} fill="#d97757" />
            </svg>
          </span>
          <span style={{ flex:1, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>Claude</span>
          <span style={{ width:18, height:18, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#b8bcc2', cursor:'pointer' }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M5 5l14 14M19 5L5 19"/>
            </svg>
          </span>
        </div>
      </div>

      {/* New tab */}
      {!isMobile && (
        <div style={{ display:'flex', alignItems:'center', marginBottom:7, marginLeft:8, flexShrink:0 }}>
          <button style={{ width:28, height:28, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#b8bcc2', background:'transparent', border:'none', cursor:'pointer' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>
      )}

      {/* Ask Gemini — far right */}
      {!isMobile && (
        <div style={{ display:'flex', alignItems:'center', marginBottom:7, marginLeft:'auto', flexShrink:0 }}>
          <button style={{ display:'flex', alignItems:'center', gap:7, background:'#3a3a3c', border:'none', padding:'7px 14px', borderRadius:12, fontSize:13.5, fontWeight:500, color:'#fff', cursor:'pointer' }}>
            <GeminiIcon size={16} /> Ask Gemini
          </button>
        </div>
      )}
    </div>
  )
}

// ─── Chrome Toolbar ──────────────────────────────────────────────────────────

const TB_BTN: React.CSSProperties = { width:34, height:34, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#e8eaed', flexShrink:0, background:'transparent', border:'none', cursor:'pointer' }
const SEP: React.CSSProperties   = { width:1, height:22, background:'rgba(255,255,255,.16)', margin:'0 6px', flexShrink:0 }

function ChromeToolbar({ onMenu }: { onMenu?: () => void }) {
  const isMobile = useIsMobile()
  return (
    <div style={{ background:'#393a3f', height:46, display:'flex', alignItems:'center', gap:4, padding: isMobile ? '0 6px' : '0 10px', flexShrink:0, userSelect:'none' }}>
      {/* Hamburger (mobile only) — opens the sidebar drawer */}
      {isMobile && (
        <button onClick={onMenu} aria-label="Open menu" style={TB_BTN}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c5c8cd" strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      )}

      {!isMobile && (
        <>
          {/* Back */}
          <button style={TB_BTN}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c5c8cd" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
          </button>
          {/* Forward (dimmed) */}
          <button style={{ ...TB_BTN, opacity:.38 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c5c8cd" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </button>
          {/* Reload */}
          <button style={TB_BTN}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#c5c8cd" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.4M21 3v5h-5"/></svg>
          </button>
        </>
      )}

      {/* Omnibox */}
      <div style={{ flex:1, minWidth:0, height:34, margin:'0 10px', background:'#171719', borderRadius:18, display:'flex', alignItems:'center', gap: isMobile ? 7 : 11, padding: isMobile ? '0 12px' : '0 16px', color:'#b8bcc2', fontSize:13.5, overflow:'hidden' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" style={{ flexShrink:0 }}>
          <path d="M3 7h10M17 7h4"/><circle cx="15" cy="7" r="2.2"/>
          <path d="M3 17h4M11 17h10"/><circle cx="9" cy="17" r="2.2"/>
        </svg>
        <span style={{ whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}><span style={{ color:'#e8eaed' }}>claude.ai</span>/chat/78a22cc0-798a-4c76-9347-af8d8a5d902c</span>
      </div>

      {!isMobile && (
        <>
          {/* Extensions (puzzle piece) */}
          <button style={TB_BTN}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c5c8cd" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
              <path d="M6 6 L9.5 6 A2.5 2.5 0 0 1 14.5 6 L18 6 Q20 6 20 8 L20 9.5 A2.5 2.5 0 0 1 20 14.5 L20 18 Q20 20 18 20 L6 20 Q4 20 4 18 L4 14.5 A2.5 2.5 0 0 0 4 9.5 L4 8 Q4 6 6 6 Z"/>
            </svg>
          </button>
          <div style={SEP}/>
        </>
      )}
      {/* Avatar */}
      <div style={{ width:27, height:27, borderRadius:'50%', background:'#6e40c9', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, margin:'0 4px', flexShrink:0 }}>S</div>
      {/* New Chrome available + menu (combined pill) */}
      {!isMobile && (
        <button style={{ display:'flex', alignItems:'center', gap:10, background:'#2f5c8f', color:'#fff', fontSize:13, padding:'8px 14px', borderRadius:20, whiteSpace:'nowrap', border:'none', cursor:'pointer' }}>
          New Chrome available
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5"  r="1.7"/>
            <circle cx="12" cy="12" r="1.7"/>
            <circle cx="12" cy="19" r="1.7"/>
          </svg>
        </button>
      )}
    </div>
  )
}

// ─── Bookmarks Bar ───────────────────────────────────────────────────────────

function GenxlIcon({ size = 16 }: { size?: number }) {
  return (
    <img src="/genxl_logo.png" alt="Genxl" width={size} height={size} style={{ flexShrink:0, objectFit:'contain', display:'block' }} />
  )
}

const BMS: { bg: string; letter: string; label: string; textColor?: string; icon?: React.ReactNode; href?: string }[] = [
  { bg:'#7c4dff', letter:'G', label:'Genxl', icon:<GenxlIcon />, href:'https://www.gnxl.org/' },
  { bg:'#34c759', letter:'N', label:'Northeastern', icon:<img src="/northeastern_logo.png" alt="Northeastern" width={16} height={16} style={{ flexShrink:0, objectFit:'contain', display:'block' }} />, href:'https://www.northeastern.edu/' },
  { bg:'#444',    letter:'\u2325', label:'GitHub', href:'https://github.com/SmeraDhananjaya0', icon:(
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff" style={{ flexShrink:0, display:'block' }}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
  ) },
  { bg:'#0a84ff', letter:'C', label:'Citrini', href:'https://www.citrini.com/', icon:(
    <span style={{ width:16, height:16, borderRadius:4, background:'#fff', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <img src="/citrini_logo.png" alt="Citrini" width={12} height={12} style={{ objectFit:'contain', display:'block' }} />
    </span>
  ) },
  { bg:'#d97757', letter:'\u2731', label:'Research \\ Anthropic', href:'https://www.anthropic.com/research', icon:(
    <span style={{ width:16, height:16, borderRadius:4, background:'#fff', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <img src="/anthropic_logo.png" alt="Anthropic" width={12} height={12} style={{ objectFit:'contain', display:'block' }} />
    </span>
  ) },
  { bg:'#10a37f', letter:'O', label:'OpenAI Research', href:'https://openai.com/research/', icon:(
    <span style={{ width:16, height:16, borderRadius:4, background:'#fff', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <img src="/openai_logo.png" alt="OpenAI" width={13} height={13} style={{ objectFit:'contain', display:'block' }} />
    </span>
  ) },
]

const BM_STYLE: React.CSSProperties = { display:'flex', alignItems:'center', gap:7, padding:'5px 9px', borderRadius:7, fontSize:12.5, color:'#b8bcc2', whiteSpace:'nowrap', background:'transparent', border:'none', cursor:'pointer' }

function BookmarksBar() {
  return (
    <div style={{ background:'#1d1d1f', height:36, display:'flex', alignItems:'center', gap:2, padding:'0 8px', overflow:'hidden', flexShrink:0, userSelect:'none' }}>
      {/* Grid icon */}
      <button style={{ ...BM_STYLE, padding:'5px 6px' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3"  y="3"  width="7" height="7" rx="1"/>
          <rect x="14" y="3"  width="7" height="7" rx="1"/>
          <rect x="3"  y="14" width="7" height="7" rx="1"/>
          <rect x="14" y="14" width="7" height="7" rx="1"/>
        </svg>
      </button>
      {/* Separator */}
      <div style={SEP}/>
      {BMS.map(({ bg, letter, label, textColor, icon, href }) => {
        const mark = icon ?? (
          <span style={{ width:16, height:16, borderRadius:4, background:bg, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, fontWeight:700, color: textColor ?? '#fff' }}>
            {letter}
          </span>
        )
        return href ? (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ ...BM_STYLE, textDecoration:'none' }}>
            {mark}
            {label}
          </a>
        ) : (
          <button key={label} style={BM_STYLE}>
            {mark}
            {label}
          </button>
        )
      })}
    </div>
  )
}

// ─── Claude Sidebar ───────────────────────────────────────────────────────────

const RECENTS = [
  'Fav Things',
  'Marathon Training Plan',
  'Book Recommendations',
  'Restaurant Recommendations',
]

// Open bin with two lines above — matches Claude.ai's "Projects" glyph.
function ProjectsIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="9" y1="4" x2="15" y2="4" />
      <line x1="7" y1="7.5" x2="17" y2="7.5" />
      <path d="M5 11h14l-2 8.5a1 1 0 0 1-1 .8H8a1 1 0 0 1-1-.8z" />
    </svg>
  )
}

// Instagram camera glyph with gradient stroke.
function InstagramGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
      <defs>
        <linearGradient id="ig-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#feda75" />
          <stop offset="25%" stopColor="#fa7e1e" />
          <stop offset="50%" stopColor="#d62976" />
          <stop offset="75%" stopColor="#962fbf" />
          <stop offset="100%" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="url(#ig-grad)" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.5" stroke="url(#ig-grad)" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.3" fill="url(#ig-grad)" />
    </svg>
  )
}

// CBS eye glyph.
function CBSGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="flex-shrink-0">
      <circle cx="12" cy="12" r="11" fill="#fff" />
      <ellipse cx="12" cy="12" rx="9.5" ry="5.5" fill="#0a2a5e" />
      <circle cx="12" cy="12" r="3.4" fill="#fff" />
      <circle cx="12" cy="12" r="1.7" fill="#0a2a5e" />
    </svg>
  )
}

// YouTube glyph.
function YouTubeGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
      <rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0000" />
      <path d="M10 8.5l5 3.5-5 3.5z" fill="#fff" />
    </svg>
  )
}

function GitHubGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="flex-shrink-0">
      <circle cx="12" cy="12" r="11" fill="#fff" />
      <path fill="#181717" d="M12 4.5a7.5 7.5 0 0 0-2.37 14.62c.38.07.5-.16.5-.36v-1.3c-2.08.45-2.52-1-2.52-1-.34-.87-.83-1.1-.83-1.1-.68-.46.05-.46.05-.46.75.06 1.15.78 1.15.78.67 1.15 1.76.82 2.19.63.07-.49.26-.82.47-1.01-1.66-.19-3.4-.83-3.4-3.7 0-.82.29-1.49.78-2.01-.08-.19-.34-.96.07-2 0 0 .63-.2 2.07.77a7.2 7.2 0 0 1 3.77 0c1.44-.97 2.07-.77 2.07-.77.41 1.04.15 1.81.07 2 .49.52.78 1.19.78 2.01 0 2.88-1.75 3.51-3.42 3.69.27.23.5.68.5 1.38v2.05c0 .2.13.43.51.36A7.5 7.5 0 0 0 12 4.5Z" />
    </svg>
  )
}

function GenxlGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
      <circle cx="12" cy="12" r="11" fill="#0b1f3a" />
      <circle cx="12" cy="12" r="9" fill="none" stroke="#4fa3ff" strokeWidth="1.4" />
      <path d="M12 3c-3 3-3 15 0 18M12 3c3 3 3 15 0 18M3.5 9h17M3.5 15h17" stroke="#4fa3ff" strokeWidth="1.1" />
    </svg>
  )
}

function FilesCarousel() {
  const items = [
    { href: 'https://www.cbsnews.com/boston/video/acton-boxboro-students-establish-genxl-which-offers-free-stem-education/', src: '/genxl-cbs.mp4', type: 'video', glyph: <CBSGlyph size={16} /> },
    { href: 'https://www.instagram.com/p/CxCD35ZR-Sy/?img_index=1', src: '/genxl-instagram.mp4', type: 'video', glyph: <InstagramGlyph size={16} /> },
    { href: 'https://www.gnxl.org/', src: '/genxl-site.png', type: 'image', glyph: <GenxlGlyph size={16} /> },
    { href: 'https://www.youtube.com/watch?v=TnRerRXlQak', src: '/genxl-intro-2021.mp4', type: 'video', glyph: <YouTubeGlyph size={16} /> },
    { href: 'https://www.instagram.com/p/C16FW-6OLlk/?img_index=1', src: '/genxl-ghana.jpeg', type: 'image', glyph: <InstagramGlyph size={16} /> },
    { href: 'https://www.instagram.com/p/CyWdaNiROnl/?img_index=1', src: '/genxl-thailand.jpeg', type: 'image', glyph: <InstagramGlyph size={16} /> },
    { href: 'https://www.instagram.com/p/CxCGvEaxnZO/?img_index=1', src: '/genxl-ghana-2.jpeg', type: 'image', glyph: <InstagramGlyph size={16} /> },
    { href: 'https://www.instagram.com/p/CviBTk4xz0S/?img_index=1', src: '/genxl-india.jpeg', type: 'image', glyph: <InstagramGlyph size={16} /> },
  ]
  const [idx, setIdx] = useState(0)
  const prev = () => setIdx(i => (i - 1 + items.length) % items.length)
  const next = () => setIdx(i => (i + 1) % items.length)

  // Browsers throttle/pause muted autoplay videos that aren't fully visible
  // (the peeking neighbors), and autoPlay won't re-fire when they re-center.
  // Explicitly (re)start playback so every video keeps looping.
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  useEffect(() => {
    videoRefs.current.forEach((v) => {
      if (v) { const p = v.play(); if (p) p.catch(() => {}) }
    })
  }, [idx])

  // Peek carousel: active slide centered, neighbors peeking on both sides.
  const SLIDE = 84 // % width of each slide
  const offset = 50 - SLIDE / 2 - idx * SLIDE // center the active slide

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${offset}%)` }}
        >
          {items.map((item, i) => {
            const isActive = i === idx
            return (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => { if (!isActive) { e.preventDefault(); setIdx(i) } }}
                style={{ flex: `0 0 ${SLIDE}%` }}
                className={`group block px-1.5 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-[#2d2d2a]">
                  {item.type === 'video' ? (
                    <video
                      ref={(el) => { videoRefs.current[i] = el }}
                      src={item.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <img src={item.src} alt="" className="absolute inset-0 w-full h-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                    {item.type === 'video' && isActive && (
                      <div className="w-11 h-11 rounded-full bg-black/45 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play size={18} className="text-white ml-0.5" fill="currentColor" />
                      </div>
                    )}
                  </div>
                  <span className="absolute top-2 left-2">{item.glyph}</span>
                </div>
              </a>
            )
          })}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
      >
        <ChevronLeft size={16} />
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
      >
        <ChevronRight size={16} />
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-2.5">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-4 bg-[#cfcfca]' : 'w-1.5 bg-[#4a4a44] hover:bg-[#6a6a66]'}`}
          />
        ))}
      </div>
    </div>
  )
}

function MitreFilesCarousel() {
  const items = [
    { href: 'https://www.mitre.org/', src: '/mitre-home.png?v=2' },
    { href: 'https://www.mitre.org/news-insights/publication/6g-and-artificial-intelligence-machine-learning', src: '/mitre-6g.png?v=2' },
    { href: 'https://arxiv.org/abs/2510.01533', src: '/mitre-nvidia.png?v=2' },
    { href: 'https://www.jhuapl.edu/work/projects-and-missions/ai-driven-wargaming', src: '/mitre-genwar.png?v=2', contain: true },
    { href: 'https://neo4j.com/blog/graphs-in-government-mitre/', src: '/mitre-cygraph.png?v=2' },
  ]
  const [idx, setIdx] = useState(0)
  const prev = () => setIdx(i => (i - 1 + items.length) % items.length)
  const next = () => setIdx(i => (i + 1) % items.length)

  // Peek carousel: active slide centered, neighbors peeking on both sides.
  const SLIDE = 84 // % width of each slide
  const offset = 50 - SLIDE / 2 - idx * SLIDE // center the active slide

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${offset}%)` }}
        >
          {items.map((item, i) => {
            const isActive = i === idx
            return (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => { if (!isActive) { e.preventDefault(); setIdx(i) } }}
                style={{ flex: `0 0 ${SLIDE}%` }}
                className={`group block px-1.5 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-white border border-[#2d2d2a]">
                  <img src={item.src} alt="" className={`absolute inset-0 w-full h-full ${item.contain ? 'object-contain' : 'object-cover object-top'}`} />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                </div>
              </a>
            )
          })}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
      >
        <ChevronLeft size={16} />
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
      >
        <ChevronRight size={16} />
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-2.5">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-4 bg-[#cfcfca]' : 'w-1.5 bg-[#4a4a44] hover:bg-[#6a6a66]'}`}
          />
        ))}
      </div>
    </div>
  )
}

function ClaudeSidebar({ onNavigate, isMobile = false, open = false, onClose }: { onNavigate: (view: string) => void; isMobile?: boolean; open?: boolean; onClose?: () => void }) {
  const [activeItem, setActiveItem] = useState('New chat')
  const [activeRecent, setActiveRecent] = useState(0)

  const navItems = [
    { icon: <Plus size={14} />,            label: 'New chat',  view: 'home' },
    { icon: <MessagesSquare size={16} />,  label: 'Chats',     view: 'chats' },
    { icon: <ProjectsIcon size={16} />,    label: 'Projects',  view: 'projects' },
  ]

  const close = () => { if (isMobile) onClose?.() }

  const asideClass = isMobile
    ? `fixed left-0 top-0 bottom-0 z-[61] w-[270px] max-w-[82vw] flex flex-col bg-[#1c1c1c] overflow-hidden border-r border-[#2a2a2a] transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full'}`
    : 'flex flex-col w-[248px] min-w-[248px] bg-[#1c1c1c] h-full overflow-hidden border-r border-[#2a2a2a]'

  return (
    <>
    {isMobile && open && (
      <div className="fixed inset-0 z-[60] bg-black/50" onClick={onClose} />
    )}
    <aside className={asideClass}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <span className="font-lora text-[17px] font-medium text-[#e8e0d4] tracking-[-0.3px]">Claude</span>
      </div>

      {/* Nav */}
      <nav className="px-2 mb-2">
        {navItems.map(({ icon, label, view }) => (
          <button
            key={label}
            onClick={() => { setActiveItem(label); if (view) onNavigate(view); close() }}
            className={`flex items-center gap-2.5 w-full px-3 py-1.5 rounded-md text-[13px] text-left transition-colors mb-0.5
              ${activeItem === label ? 'bg-[#2e2e2e] text-[#e0e0e0]' : 'text-[#888] hover:bg-[#242424] hover:text-[#ccc]'}`}
          >
            <span className="opacity-70">{icon}</span>
            {label}
          </button>
        ))}
      </nav>

      {/* Products section */}
      <div className="px-2 mb-3">
        <p className="px-3 py-1 text-[10px] font-semibold text-[#555] uppercase tracking-widest">Products</p>
        <button
          onClick={() => { setActiveItem('Code'); onNavigate('code'); close() }}
          className={`flex items-center gap-2.5 w-full px-3 py-1.5 rounded-md text-[13px] transition-colors mb-0.5
            ${activeItem === 'Code' ? 'bg-[#2e2e2e] text-[#e0e0e0]' : 'text-[#888] hover:bg-[#242424] hover:text-[#ccc]'}`}
        >
          <Code2 size={14} className="opacity-70" />
          Code
        </button>
      </div>

      {/* Starred */}
      <div className="px-2 mb-3">
        <p className="px-3 py-1 text-[10px] font-semibold text-[#555] uppercase tracking-widest">Starred</p>
        <button
          onClick={() => { setActiveItem('Who am I?'); onNavigate('whoami'); close() }}
          className={`flex items-center gap-2 w-full px-3 py-1.5 rounded-md text-[12px] transition-colors truncate
            ${activeItem === 'Who am I?' ? 'bg-[#2e2e2e] text-[#ddd]' : 'text-[#888] hover:bg-[#242424] hover:text-[#ccc]'}`}
        >
          <span className="truncate">Who am I?</span>
        </button>
        <button
          onClick={() => { setActiveItem('Principles I live by'); onNavigate('principles'); close() }}
          className={`flex items-center gap-2 w-full px-3 py-1.5 rounded-md text-[12px] transition-colors truncate
            ${activeItem === 'Principles I live by' ? 'bg-[#2e2e2e] text-[#ddd]' : 'text-[#888] hover:bg-[#242424] hover:text-[#ccc]'}`}
        >
          <span className="truncate">Principles I live by</span>
        </button>
      </div>

      {/* Recents */}
      <div className="px-2 flex flex-col flex-1 min-h-0">
        <div className="flex items-center justify-between px-3 py-1 mb-0.5">
          <p className="text-[10px] font-semibold text-[#555] uppercase tracking-widest">Recents</p>
        </div>
        <div className="recents-scroll flex-1 min-h-0">
          {RECENTS.map((chat, i) => (
            <button
              key={i}
              onClick={() => {
                setActiveRecent(i)
                if (chat === 'Fav Things') onNavigate('favthings')
                else if (chat === 'Marathon Training Plan') onNavigate('marathon')
                else if (chat === 'Book Recommendations') onNavigate('books')
                else if (chat === 'Restaurant Recommendations') onNavigate('restaurants')
                close()
              }}
              className={`flex w-full px-3 py-1.5 rounded-md text-[12px] text-left truncate transition-colors mb-0.5
                ${activeRecent === i ? 'bg-[#2e2e2e] text-[#ddd]' : 'text-[#777] hover:bg-[#242424] hover:text-[#bbb]'}`}
            >
              <span className="truncate">{chat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* User card */}
      <div className="flex items-center gap-2.5 px-3 py-3 border-t border-[#2a2a2a] mt-1 flex-shrink-0">
        <div className="w-7 h-7 rounded-full bg-[#c8c5b8] flex items-center justify-center text-[#1d1d1f] text-[11px] font-bold flex-shrink-0">S</div>
        <div className="flex flex-col flex-1 min-w-0">
          <span className="text-[12px] text-[#ccc] font-medium leading-tight">smera</span>
          <span className="text-[10px] text-[#666]">Max plan</span>
        </div>
      </div>
    </aside>
    </>
  )
}

// ─── Claude Main Area – Home ──────────────────────────────────────────────────

// ─── Model Selector Dropdown ──────────────────────────────────────────────────

const MODELS: { name: string; sub: string; badge?: string }[] = [
  { name: 'Version 2.0', sub: 'For your toughest challenges', badge: 'Available starting Sept 30th 2026' },
  { name: 'Nasty 19',  sub: 'For complex tasks' },
  { name: 'M4 18',     sub: 'Most efficient for everyday tasks' },
  { name: 'Mark l 17', sub: 'Training Wheels Protocol' },
]

function ModelSelector({ openUp = true, alignRight = true }: { openUp?: boolean; alignRight?: boolean }) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState('Version 2.0')

  return (
    <div className="relative">
      {/* Trigger pill: model name + effort + chevron */}
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1a1a18] hover:bg-[#242421] border border-[#34342f] transition-colors"
      >
        <span className="text-[14px] font-medium text-[#f5f5f3]">{selected}</span>
        <span className="text-[14px] text-[#8a8a85]">High</span>
        <ChevronDown size={15} className="text-[#8a8a85]" />
      </button>

      {open && (
        <>
          {/* click-away overlay */}
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />

          {/* panel — compact; opens up/down and left/right-aligned so it never gets cut off */}
          <div className={`absolute ${alignRight ? 'right-0' : 'left-0'} ${openUp ? 'bottom-full mb-2' : 'top-full mt-2'} w-[420px] max-w-[calc(100vw-24px)] max-h-[calc(100vh-110px)] overflow-y-auto z-50 p-1 rounded-xl bg-[#2b2a28] border border-[#3a3a38] shadow-[0_20px_50px_rgba(0,0,0,0.55)]`}>
            {/* Selectable models */}
            {MODELS.map(({ name, sub, badge }) => (
              <button
                key={name}
                onClick={() => { setSelected(name); setOpen(false) }}
                className="flex items-center w-full text-left px-3 py-1.5 rounded-[10px] hover:bg-[#34332f] transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <span className="text-[13.5px] font-[450] leading-[1.25] text-[#f2f2ef]">{name}</span>
                    {badge && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#33332f] text-[11.5px] text-[#8a8a85] whitespace-nowrap">
                        <Info size={11} />
                        {badge}
                      </span>
                    )}
                  </div>
                  <div className="text-[12px] leading-[1.25] text-[#8a8a85] mt-px">{sub}</div>
                </div>
                {selected === name && (
                  <Check size={15} strokeWidth={2.5} className="text-[#4a9eff] flex-shrink-0 ml-2.5" />
                )}
              </button>
            ))}

            <div className="h-px bg-[#3a3a38] my-0.5" />

            {/* Effort */}
            <button className="flex items-center w-full px-3 py-1.5 rounded-[10px] hover:bg-[#34332f] transition-colors">
              <span className="text-[13.5px] font-[450] text-[#f2f2ef]">Effort</span>
              <span className="ml-auto flex items-center gap-1.5 text-[#8a8a85] text-[13px]">
                High
                <ChevronRight size={14} />
              </span>
            </button>

            <div className="h-px bg-[#3a3a38] my-0.5" />

            {/* More models */}
            <button className="flex items-center w-full px-3 py-1.5 rounded-[10px] hover:bg-[#34332f] transition-colors">
              <span className="text-[13.5px] font-[450] text-[#f2f2ef]">More models</span>
              <ChevronRight size={14} className="ml-auto text-[#8a8a85]" />
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function ClaudeHomeView() {
  const [input, setInput] = useState('')
  const isMobile = useIsMobile()

  const suggestions = [
    { icon: <Pen size={16} />,             label: 'Write' },
    { icon: <GraduationCap size={16} />,   label: 'Learn' },
    { icon: <Code2 size={16} />,           label: 'Code' },
    { icon: <Coffee size={16} />,          label: 'Life stuff' },
    { icon: <GmailIcon />,                 label: 'From Gmail' },
  ]

  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Hero – centered vertically in remaining space */}
      <div className="flex flex-col items-center justify-center flex-1 px-4 md:px-6 pb-8">
        {/* Asterisk + "smera returns!" */}
        <div className="flex items-center gap-3 mb-6 md:gap-4 md:mb-10">
          <ClaudeAsterisk size={isMobile ? 38 : 54} color="#c96442" />
          <h1 className="font-lora text-[28px] md:text-[42px] font-medium tracking-[-1px] text-[#e8d5c4] leading-none">
            smera returns!
          </h1>
        </div>

        {/* Input card */}
        <div className="w-full max-w-2xl rounded-2xl bg-[#252525] border border-[#333] shadow-xl">
          {/* Unavailability banner */}
          <div className="px-4 py-2.5 border-b border-[#333] bg-[#222] rounded-t-2xl">
            <span className="text-[12px] text-[#888]">Version 2.0 is available starting Sept 30th 2026.</span>
          </div>

          {/* Input */}
          <div className="relative px-4 pt-4 pb-2">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Stalk me to get to know me"
              className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-[#ccc] placeholder-[#555] min-h-[52px] max-h-36 leading-relaxed"
              rows={2}
            />
          </div>

          {/* Bottom toolbar */}
          <div className="flex items-center justify-end px-3 pb-3 pt-1">
            <ModelSelector />
          </div>
        </div>

        {/* Suggestion pills */}
        <div className="flex items-center gap-2 mt-4 flex-wrap justify-center">
          {suggestions.map(({ icon, label }) => (
            <button
              key={label}
              onClick={label === 'From Gmail' ? () => { window.location.href = 'mailto:smerad06@gmail.com' } : undefined}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#252525] hover:bg-[#2e2e2e] border border-[#333] text-white text-[13px] transition-colors"
            >
              <span className="text-[#888]">{icon}</span>
              {label}
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}

// ─── Claude Code Setup View ───────────────────────────────────────────────────

function CursorIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path fill="#6b6b6b" d="M12 2 3 7v10l9 5z"/>
      <path fill="#9a9a9a" d="M12 2 21 7v10l-9 5z"/>
      <path fill="#cfcfcf" d="M3 7l9 5 9-5-9 5z"/>
      <path fill="#e8e8e8" d="M12 12 21 7v10z" opacity="0.5"/>
    </svg>
  )
}

function SupabaseIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path fill="#3ECF8E" d="M13.2 2.3c.5-.6 1.5-.3 1.5.5v8h5.4c1 0 1.5 1.1.9 1.9l-8.2 9.9c-.5.6-1.5.3-1.5-.5v-8H5.9c-1 0-1.5-1.1-.9-1.9z"/>
    </svg>
  )
}

function PaperIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 39 39" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M39 24H24V6H6V24H24V39H0V6H6V0H39V24Z" fill="#81ACEC"/>
    </svg>
  )
}

/* Light code-editor screenshot mockup that bleeds off the card's right edge */
function ContributionGraph() {
  const WEEKS = 53
  const DAYS = 7
  const months = ['Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May','Jun']
  const levelColors = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353']

  // Sparse contribution data matching reference — [week, day, level]
  // day: 0=Sun 1=Mon 2=Tue 3=Wed 4=Thu 5=Fri 6=Sat
  const greens: [number, number, number][] = [
    // Jun (start)
    [1, 3, 3],
    // Aug cluster
    [8, 5, 4], [8, 6, 2],
    [9, 0, 2], [9, 2, 2], [9, 4, 2], [9, 5, 3], [9, 6, 2],
    [10, 0, 2], [10, 2, 2], [10, 6, 2],
    [11, 4, 3],
    // Sep
    [14, 4, 3],
    // Oct
    [18, 6, 2],
    // Dec
    [27, 5, 3], [27, 6, 2],
    // Jan cluster
    [30, 3, 2], [30, 4, 2], [30, 5, 4], [30, 6, 2],
    [31, 4, 2],
    // Feb cluster
    [34, 1, 2], [34, 3, 2], [34, 4, 2],
    [35, 2, 2], [35, 4, 2], [35, 6, 2],
    [36, 1, 4], [36, 2, 2],
    // May
    [49, 5, 3],
    // Jun (end)
    [51, 1, 3], [51, 5, 2], [51, 6, 2],
    [52, 1, 3], [52, 2, 3],
  ]

  const fallbackCells: number[][] = Array.from({ length: WEEKS }, () => Array(DAYS).fill(0))
  greens.forEach(([w, d, lvl]) => { if (w < WEEKS && d < DAYS) fallbackCells[w][d] = lvl })

  const [cells, setCells] = useState<number[][]>(fallbackCells)
  const [monthLabels, setMonthLabels] = useState<string[]>(months)

  useEffect(() => {
    let ignore = false
    const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    fetch('https://github-contributions-api.jogruber.de/v4/SmeraDhananjaya0?y=last')
      .then((res) => res.json())
      .then((data) => {
        if (ignore) return
        const contributions: { date: string; count: number; level: number }[] = data.contributions
        if (!contributions || contributions.length === 0) return
        // Trailing 53 weeks of days
        const recent = contributions.slice(-WEEKS * DAYS)
        // Pad front so column 0 starts on a Sunday
        const lead = new Date(recent[0].date).getUTCDay()
        const padded: ({ date: string; level: number } | null)[] = [
          ...Array(lead).fill(null),
          ...recent.map((c) => ({ date: c.date, level: c.level })),
        ]
        const grid: number[][] = Array.from({ length: WEEKS }, () => Array(DAYS).fill(0))
        const labels: string[] = Array(WEEKS).fill('')
        let lastMonth = -1
        for (let w = 0; w < WEEKS; w++) {
          for (let d = 0; d < DAYS; d++) {
            const entry = padded[w * DAYS + d]
            if (entry) grid[w][d] = entry.level
          }
          // Month label from first real day of the column
          const first = padded.slice(w * DAYS, w * DAYS + DAYS).find((e) => e !== null)
          if (first) {
            const m = new Date(first.date).getUTCMonth()
            if (m !== lastMonth) {
              labels[w] = monthNames[m]
              lastMonth = m
            }
          }
        }
        setCells(grid)
        setMonthLabels(labels)
      })
      .catch(() => { /* keep fallback */ })
    return () => { ignore = true }
  }, [])

  return (
    <div className="w-full">
      {/* month labels */}
      <div className="flex pl-[44px] mb-1.5">
        {monthLabels.map((m, i) => (
          <span key={i} className="flex-1 text-[12px] text-[#7d8590]">{m}</span>
        ))}
      </div>
      <div className="flex">
        {/* day labels */}
        <div className="flex flex-col justify-between w-[40px] flex-shrink-0 pr-1.5 text-[12px] text-[#7d8590] leading-none">
          <span className="flex-1" />
          <span className="flex-1 flex items-center">Mon</span>
          <span className="flex-1" />
          <span className="flex-1 flex items-center">Wed</span>
          <span className="flex-1" />
          <span className="flex-1 flex items-center">Fri</span>
          <span className="flex-1" />
        </div>
        {/* grid */}
        <div className="flex-1 flex gap-[4px]">
          {cells.map((col, w) => (
            <div key={w} className="flex-1 flex flex-col gap-[4px]">
              {col.map((level, d) => (
                <div
                  key={d}
                  className="aspect-square rounded-[3px]"
                  style={{ backgroundColor: levelColors[level] }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      {/* footer */}
      <div className="flex items-center justify-end mt-3.5 text-[13px] text-[#7d8590]">
        <span className="flex items-center gap-[4px]">
          Less
          {levelColors.map((c) => (
            <span key={c} className="w-[13px] h-[13px] rounded-[3px] inline-block" style={{ backgroundColor: c }} />
          ))}
          More
        </span>
      </div>
    </div>
  )
}

// ─── Interactive terminal (virtual filesystem + zsh-like shell) ───────────────
type FSNode =
  | { type: 'dir'; children: Record<string, FSNode> }
  | { type: 'file'; content: string }

type TermLine = { html: string; cls?: 'cmdline' | 'dim' }

const TERM_USER = 'smeradhananjaya'
const TERM_HOST = 'MacBook-Pro'
const TERM_SYM = '%'

const TERM_BOW = `⠀⢀⠀⢀⡠⢤⣤⣀⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⢠⣯⠄⠀⠈⠉⠉⠙⢖⢄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⠤⠴⠦⠤⣀⠀
⠘⣧⣄⠀⡀⠀⠀⠀⠀⠉⠪⠢⡀⠀⠀⠀⠀⠀⠀⣀⠤⠂⠀⠀⠀⠀⠀⠀⠈⡆
⠀⣟⢋⠀⠀⠀⠀⠀⠀⠠⠀⢄⡘⣴⠶⣶⣶⣶⡋⡁⠀⠀⡀⠀⠀⠀⠀⠀⢀⡇
⠀⣟⠂⠀⠀⠀⠀⠐⠓⠊⢁⢈⣹⡟⣺⣸⣷⠿⠖⠂⠀⠀⠁⠀⠀⠀⠀⢄⣾⠀
⠀⡟⠀⠀⠀⠀⢀⣠⣴⣿⣿⣿⣿⣿⡿⣿⣿⣿⣿⡶⣶⣶⣄⡀⠀⠀⠀⠹⡏⠀
⠀⣿⡂⢀⣴⣿⠟⠙⠉⢙⣿⣿⢫⠋⠀⠘⡿⡌⠻⢟⠙⠛⠿⢿⣿⣄⠀⢀⠇⠀
⠀⠘⢵⣾⣛⣁⡴⠔⠚⣡⣿⡿⠏⠀⠀⠀⢰⡿⡄⠀⠈⠒⢤⣈⡽⢿⣷⠞⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⣰⢿⢻⡽⠀⠀⠀⠀⢸⡞⠛⡄⠀⠀⠀⠀⠈⠉⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⡰⠉⠜⢡⠁⠀⠀⠀⠀⠀⣇⡀⠙⢆⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⢰⠁⡈⠄⡼⠀⠀⠀⠀⠀⠀⠘⣄⠀⠈⢆⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⢸⡟⠀⠠⡇⠀⠀⠀⠀⠀⠀⠀⠈⢆⠀⢾⡀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⢸⡁⠀⠀⡇⠀⠀⠀⠀⠀⠀⠀⠀⢘⠀⢼⠇⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠈⣇⠀⠀⢻⠀⠀⠀⠀⠀⠀⠀⠀⢸⢿⡜⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⢀⡏⢀⠀⡏⠀⠀⠀⠀⠀⠀⠀⠀⣿⡿⠁⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⢸⡁⠀⡜⠀⠀⠀⠀⠀⠀⠀⠀⠀⡟⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⢛⡿⡸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠘⣿⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀`

const TERM_WELCOME = 'Welcome back, Smera 💝'

function termEsc(s: string) {
  return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c] as string))
}
function termDir(s: string) { return `<span style="color:#ffe9a8;font-weight:700">${s}</span>` }
function termPathLabel(cwd: string[]) { return cwd.length ? '~/' + cwd.join('/') : '~' }
function termPrompt(cwd: string[]) { return `${TERM_USER}@${TERM_HOST} ${termPathLabel(cwd)} ${TERM_SYM}` }

function makeTermFS(): FSNode {
  return {
    type: 'dir',
    children: {
      projects: { type: 'dir', children: {
        'claude-ui': { type: 'dir', children: {
          'README.md': { type: 'file', content: 'A pixel-perfect Claude.ai clone built with React + Vite.' },
        } },
        gnxl: { type: 'dir', children: {
          'about.txt': { type: 'file', content: 'STEM education nonprofit. https://www.gnxl.org' },
        } },
      } },
      notes: { type: 'dir', children: {
        'todo.txt': { type: 'file', content: '- water the plants\n- ship the site\n- be nice to yourself' },
      } },
      'about.txt': { type: 'file', content: 'Smera Dhananjaya 💝\nCS @ Northeastern · STEM education advocate\nbuilding w/ intention' },
    },
  }
}

function termResolve(target: string, cwd: string[]) {
  const fromRoot = target.startsWith('/') || target.startsWith('~')
  const parts = target.replace(/^~\/?/, '').split('/').filter(Boolean)
  const base = fromRoot ? [] : cwd.slice()
  for (const p of parts) {
    if (p === '.') continue
    else if (p === '..') { if (base.length) base.pop() }
    else base.push(p)
  }
  return base
}
function termNodeAt(root: FSNode, pathArr: string[]): FSNode | null {
  let node: FSNode = root
  for (const seg of pathArr) {
    if (node.type !== 'dir' || !node.children[seg]) return null
    node = node.children[seg]
  }
  return node
}

function termBanner(): TermLine[] {
  return [
    { html: `<div style="display:flex;align-items:center;gap:1.25em;flex-wrap:nowrap"><pre style="margin:0;line-height:1.15;color:rgba(255,255,255,0.94);flex:none">${termEsc(TERM_BOW)}</pre><div style="flex:1;min-width:0">${termEsc(TERM_WELCOME)}</div></div>` },
    { html: `<span style="color:rgba(255,255,255,0.72)">type </span>${termDir('help')}<span style="color:rgba(255,255,255,0.72)"> to see what you can do.</span>` },
  ]
}

function TerminalWindow({ onClose, onMinimize }: { onClose: () => void; onMinimize: () => void }) {
  const W = Math.min(580, window.innerWidth - 24)   // windowed width (clamped to viewport)
  const SCREEN_H = 360                // windowed terminal height

  const MIN_W = 280                   // smallest the window can shrink to
  const MIN_H = 160                   // smallest screen (content) height

  const [pos, setPos] = useState({ x: Math.max(12, window.innerWidth / 2 - W / 2), y: 140 })
  const [size, setSize] = useState({ w: W, h: SCREEN_H })
  const [dragging, setDragging] = useState(false)
  const [resizing, setResizing] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const isMobile = useIsMobile()
  const fs = fullscreen || isMobile   // mobile is always full-screen (no drag/resize)
  const offset = useRef({ x: 0, y: 0 })
  const resizeRef = useRef({ dir: '', startX: 0, startY: 0, startW: 0, startH: 0, startLeft: 0, startTop: 0 })

  const fsRef = useRef<FSNode>(makeTermFS())
  const historyRef = useRef<string[]>([])
  const histIdxRef = useRef(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const [cwd, setCwd] = useState<string[]>([])
  const [lines, setLines] = useState<TermLine[]>(() => termBanner())
  const [input, setInput] = useState('')

  useEffect(() => {
    if (!dragging) return
    const move = (e: MouseEvent) => setPos({ x: e.clientX - offset.current.x, y: e.clientY - offset.current.y })
    const up = () => setDragging(false)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
  }, [dragging])

  useEffect(() => {
    if (!resizing) return
    const move = (e: MouseEvent) => {
      const r = resizeRef.current
      const dx = e.clientX - r.startX
      const dy = e.clientY - r.startY
      let w = r.startW, h = r.startH, x = r.startLeft, y = r.startTop
      if (r.dir.includes('e')) w = Math.max(MIN_W, r.startW + dx)
      if (r.dir.includes('s')) h = Math.max(MIN_H, r.startH + dy)
      if (r.dir.includes('w')) { w = Math.max(MIN_W, r.startW - dx); x = r.startLeft + (r.startW - w) }
      if (r.dir.includes('n')) { h = Math.max(MIN_H, r.startH - dy); y = r.startTop + (r.startH - h) }
      setSize({ w, h })
      setPos({ x, y })
    }
    const up = () => setResizing(false)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
  }, [resizing])

  useEffect(() => { inputRef.current?.focus() }, [])
  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight }, [lines])

  const startDrag = (e: React.MouseEvent) => {
    if (fs) return
    offset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }
    setDragging(true)
  }

  const startResize = (dir: string) => (e: React.MouseEvent) => {
    if (fs) return
    e.preventDefault()
    e.stopPropagation()
    resizeRef.current = { dir, startX: e.clientX, startY: e.clientY, startW: size.w, startH: size.h, startLeft: pos.x, startTop: pos.y }
    setResizing(true)
  }

  function runCommand(raw: string) {
    const root = fsRef.current
    let curCwd = cwd
    const out: TermLine[] = [{ html: termEsc(termPrompt(cwd) + ' ' + raw), cls: 'cmdline' }]
    const print = (html: string, cls?: TermLine['cls']) => out.push({ html, cls })
    const printText = (t: string, cls?: TermLine['cls']) => print(termEsc(t), cls)
    const trimmed = raw.trim()

    if (trimmed === 'clear') {
      historyRef.current.push(trimmed)
      histIdxRef.current = historyRef.current.length
      setLines([])
      setInput('')
      return
    }

    if (trimmed) {
      historyRef.current.push(trimmed)
      const [name, ...args] = trimmed.split(/\s+/)
      switch (name) {
        case 'help':
          print([
            'available commands',
            `  ${termDir('ls')} [path]      list what's here`,
            `  ${termDir('cd')} &lt;dir&gt;      move into a folder ( cd .. to go up )`,
            `  ${termDir('pwd')}           where am i?`,
            `  ${termDir('mkdir')} &lt;name&gt;  make a new folder`,
            `  ${termDir('touch')} &lt;name&gt;  make a new file`,
            `  ${termDir('cat')} &lt;file&gt;     read a file`,
            `  ${termDir('rm')} &lt;name&gt;       delete a file or folder`,
            `  ${termDir('tree')}          show everything as a tree`,
            `  ${termDir('echo')} &lt;text&gt;    print text`,
            `  ${termDir('date')}          today's date`,
            `  ${termDir('bow')}           redraw the bow ♡`,
            `  ${termDir('clear')}         clear the screen`,
          ].join('\n'))
          break
        case 'ls': {
          const node = termNodeAt(root, args[0] ? termResolve(args[0], curCwd) : curCwd)
          if (!node) { printText(`ls: ${args[0]}: No such file or directory`); break }
          if (node.type === 'file') { printText(args[0]); break }
          const names = Object.keys(node.children).sort()
          if (names.length) print(names.map(n => node.children[n].type === 'dir' ? termDir(termEsc(n) + '/') : termEsc(n)).join('   '))
          break
        }
        case 'cd': {
          if (!args[0] || args[0] === '~') { curCwd = []; break }
          const target = termResolve(args[0], curCwd)
          const node = termNodeAt(root, target)
          if (!node) { printText(`cd: no such file or directory: ${args[0]}`); break }
          if (node.type !== 'dir') { printText(`cd: not a directory: ${args[0]}`); break }
          curCwd = target
          break
        }
        case 'pwd':
          printText('/Users/' + TERM_USER + (curCwd.length ? '/' + curCwd.join('/') : ''))
          break
        case 'mkdir': {
          if (!args[0]) { printText('mkdir: missing operand'); break }
          const full = termResolve(args[0], curCwd)
          const pnode = termNodeAt(root, full.slice(0, -1))
          const nm = full[full.length - 1]
          if (!pnode || pnode.type !== 'dir') { printText(`mkdir: ${args[0]}: No such file or directory`); break }
          if (pnode.children[nm]) { printText(`mkdir: ${nm}: File exists`); break }
          pnode.children[nm] = { type: 'dir', children: {} }
          break
        }
        case 'touch': {
          if (!args[0]) { printText('touch: missing file operand'); break }
          const full = termResolve(args[0], curCwd)
          const pnode = termNodeAt(root, full.slice(0, -1))
          const nm = full[full.length - 1]
          if (!pnode || pnode.type !== 'dir') { printText(`touch: ${args[0]}: No such file or directory`); break }
          if (!pnode.children[nm]) pnode.children[nm] = { type: 'file', content: '' }
          break
        }
        case 'cat': {
          if (!args[0]) { printText('cat: missing file operand'); break }
          const node = termNodeAt(root, termResolve(args[0], curCwd))
          if (!node) { printText(`cat: ${args[0]}: No such file or directory`); break }
          if (node.type === 'dir') { printText(`cat: ${args[0]}: Is a directory`); break }
          printText(node.content || '')
          break
        }
        case 'rm': {
          if (!args[0]) { printText('rm: missing operand'); break }
          const full = termResolve(args[0], curCwd)
          const pnode = termNodeAt(root, full.slice(0, -1))
          const nm = full[full.length - 1]
          if (!pnode || pnode.type !== 'dir' || !pnode.children[nm]) { printText(`rm: ${args[0]}: No such file or directory`); break }
          delete pnode.children[nm]
          break
        }
        case 'echo':
          printText(args.join(' '))
          break
        case 'tree': {
          const start = termNodeAt(root, curCwd)
          const treeLines = [termDir(termEsc(termPathLabel(curCwd)))]
          const walk = (node: FSNode, prefix: string) => {
            if (node.type !== 'dir') return
            const names = Object.keys(node.children).sort()
            names.forEach((n, i) => {
              const last = i === names.length - 1
              const child = node.children[n]
              const label = child.type === 'dir' ? termDir(termEsc(n) + '/') : termEsc(n)
              treeLines.push(termEsc(prefix) + (last ? '└── ' : '├── ') + label)
              if (child.type === 'dir') walk(child, prefix + (last ? '    ' : '│   '))
            })
          }
          if (start) walk(start, '')
          print(treeLines.join('\n'))
          break
        }
        case 'date':
          printText(new Date().toString())
          break
        case 'bow':
          out.push(...termBanner())
          break
        default:
          printText(`zsh: command not found: ${name}`)
      }
    }

    histIdxRef.current = historyRef.current.length
    if (curCwd !== cwd) setCwd(curCwd)
    setLines(prev => [...prev, ...out])
    setInput('')
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      runCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (histIdxRef.current > 0) { histIdxRef.current--; setInput(historyRef.current[histIdxRef.current]) }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIdxRef.current < historyRef.current.length - 1) { histIdxRef.current++; setInput(historyRef.current[histIdxRef.current]) }
      else { histIdxRef.current = historyRef.current.length; setInput('') }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const parts = input.split(/\s+/)
      const frag = parts[parts.length - 1]
      const here = termNodeAt(fsRef.current, cwd)
      if (!frag || !here || here.type !== 'dir') return
      const matches = Object.keys(here.children).filter(n => n.startsWith(frag))
      if (matches.length === 1) {
        const node = here.children[matches[0]]
        parts[parts.length - 1] = matches[0] + (node.type === 'dir' ? '/' : '')
        setInput(parts.join(' '))
      } else if (matches.length > 1) {
        setLines(prev => [...prev, { html: termEsc(matches.join('   ')), cls: 'dim' }])
      }
    }
  }

  const frameStyle: React.CSSProperties = fs
    ? { position: 'fixed', inset: 0, width: '100%', height: '100%', borderRadius: 0, zIndex: 100 }
    : { position: 'fixed', left: pos.x, top: pos.y, width: size.w, borderRadius: 12, zIndex: 50 }
  const screenHeight = fs ? 'calc(100vh - 28px)' : size.h

  return (
    <div style={frameStyle} className="overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)] border border-black/50 select-none">
      <style>{`@keyframes termblink{50%{opacity:0}} .term-cursor{display:inline-block;width:.55em;height:1.05em;background:rgba(255,255,255,0.82);transform:translateY(.18em);animation:termblink 1.05s steps(1) infinite} .term-screen::-webkit-scrollbar{width:12px} .term-screen::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.18);border-radius:12px}`}</style>
      {/* resize handles */}
      {!fs && (
        <>
          <div onMouseDown={startResize('n')}  style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, cursor: 'ns-resize', zIndex: 60 }} />
          <div onMouseDown={startResize('s')}  style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 6, cursor: 'ns-resize', zIndex: 60 }} />
          <div onMouseDown={startResize('e')}  style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: 6, cursor: 'ew-resize', zIndex: 60 }} />
          <div onMouseDown={startResize('w')}  style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 6, cursor: 'ew-resize', zIndex: 60 }} />
          <div onMouseDown={startResize('nw')} style={{ position: 'absolute', top: 0, left: 0, width: 14, height: 14, cursor: 'nwse-resize', zIndex: 61 }} />
          <div onMouseDown={startResize('ne')} style={{ position: 'absolute', top: 0, right: 0, width: 14, height: 14, cursor: 'nesw-resize', zIndex: 61 }} />
          <div onMouseDown={startResize('sw')} style={{ position: 'absolute', bottom: 0, left: 0, width: 14, height: 14, cursor: 'nesw-resize', zIndex: 61 }} />
          <div onMouseDown={startResize('se')} style={{ position: 'absolute', bottom: 0, right: 0, width: 14, height: 14, cursor: 'nwse-resize', zIndex: 61 }} />
        </>
      )}
      {/* title bar (drag handle) */}
      <div
        onMouseDown={startDrag}
        className={`relative flex items-center h-7 px-3 bg-gradient-to-b from-[#3b3b3b] to-[#2b2b2b] ${fs ? '' : 'cursor-grab active:cursor-grabbing'}`}
      >
        <div className="flex items-center gap-2 group">
          {/* red — close */}
          <button onClick={onClose} aria-label="Close" className="w-3 h-3 rounded-full bg-[#ff5f57] hover:bg-[#ff4036] flex items-center justify-center">
            <X size={8} strokeWidth={3} className="text-black/60 opacity-0 group-hover:opacity-100" />
          </button>
          {/* yellow — minimize to dock */}
          <button onClick={onMinimize} aria-label="Minimize" className="w-3 h-3 rounded-full bg-[#febc2e] hover:bg-[#f5a623] flex items-center justify-center">
            <span className="block w-1.5 h-[1.5px] bg-black/60 opacity-0 group-hover:opacity-100" />
          </button>
          {/* green — fullscreen toggle */}
          <button onClick={() => setFullscreen(f => !f)} aria-label="Fullscreen" className="w-3 h-3 rounded-full bg-[#28c840] hover:bg-[#1eb135] flex items-center justify-center">
            <span className="block w-[5px] h-[5px] border-l-2 border-b-2 border-black/60 opacity-0 group-hover:opacity-100 rotate-45" />
          </button>
        </div>
        <span className="absolute left-1/2 -translate-x-1/2 text-[12px] text-[#c9c9c4] font-medium pointer-events-none">smeradhananjaya — -zsh</span>
      </div>
      {/* terminal screen */}
      <div
        ref={scrollRef}
        onMouseDown={() => { if (!window.getSelection()?.toString()) setTimeout(() => inputRef.current?.focus(), 0) }}
        className="term-screen"
        style={{ height: screenHeight, overflowY: 'auto', background: '#ff14c8', color: '#fff', padding: '14px 16px 16px', font: '14px/1.45 Menlo, Monaco, "SF Mono", Consolas, monospace', cursor: 'text' }}
      >
        {lines.map((l, i) => (
          <div
            key={i}
            style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', marginTop: l.cls === 'cmdline' ? '0.7em' : undefined, color: l.cls === 'dim' ? 'rgba(255,255,255,0.72)' : undefined }}
            dangerouslySetInnerHTML={{ __html: l.html }}
          />
        ))}
        <div style={{ marginTop: '0.7em', display: 'flex', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <span style={{ whiteSpace: 'pre' }}>{termPrompt(cwd)}</span>
          <span style={{ marginLeft: '1ch', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{input}</span>
          <span className="term-cursor" aria-hidden="true" />
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off" autoCapitalize="off" spellCheck={false}
            aria-label="terminal input"
            style={{ position: 'absolute', opacity: 0, width: 1, height: 1, left: -9999, padding: 0, border: 0 }}
          />
        </div>
      </div>
    </div>
  )
}

function ClaudeCodeView({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const tools: { icon: React.ReactNode; label: string; href: string; onClick?: () => void }[] = [
    { icon: <Terminal size={15} />,             label: 'Terminal', href: '', onClick: onOpenTerminal },
    { icon: <CursorIcon size={15} />,           label: 'Cursor',   href: 'https://cursor.com/get-started?utm_source=google_paid&utm_campaign=[Search]%20[Brand]%20[EN]%20[Core%20T1]%20[Broad]%20[VBB]%20Brand&utm_term=cursor&utm_medium=paid&utm_content=798404224783&cc_platform=google&cc_campaignid=23656700841&cc_adgroupid=195242436478&cc_adid=798404224783&cc_keyword=cursor&cc_matchtype=b&cc_device=c&cc_network=g&cc_placement=&cc_location=9061285&cc_adposition=&gad_source=1&gad_campaignid=23656700841&gbraid=0AAAABAkdGgQ0YcfP9_Nkmzgn9gbLVwy2s&gclid=CjwKCAjwxb7RBhA5EiwAQ-AAdJIYUcT6t7fwlwMMmchAW_EzQwkAaiAZMlEXTWxnXTgJY6EW68hVyxoCYdoQAvD_BwE' },
    { icon: <ClaudeAsterisk size={15} color="#d97757" />, label: 'Claude', href: 'https://claude.com/product/claude-code' },
    { icon: <SupabaseIcon size={15} />,         label: 'Supabase', href: 'https://supabase.com/' },
    { icon: <PaperIcon size={15} />,            label: 'Paper',    href: 'https://paper.design/' },
  ]
  return (
    <main className="flex-1 h-full bg-[#1a1a1a] overflow-y-auto">
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-9">
          <h1 className="font-lora text-[32px] font-medium text-[#ece9e2] tracking-[-0.5px] mb-2">Get up and start building</h1>
          <p className="text-[14.5px] text-[#8a8a85]">check out my stack</p>
        </div>

        {/* Feature card */}
        <a
          href="https://github.com/SmeraDhananjaya0"
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-[20px] border border-[#333] bg-gradient-to-br from-[#272727] to-[#1f1f1f] px-7 py-7 no-underline cursor-pointer hover:border-[#444] transition-colors"
        >
          <ContributionGraph />
        </a>

        {/* Tool pills */}
        <div className="flex items-center justify-center gap-2.5 flex-wrap mt-6">
          {tools.map(({ icon, label, href, onClick }) => {
            const cls = "flex items-center gap-2 px-4 py-2 rounded-lg bg-[#252525] hover:bg-[#2e2e2e] border border-[#363636] text-[#cfcfca] text-[13.5px] transition-colors"
            const inner = (<><span className="text-[#9a9a93]">{icon}</span>{label}</>)
            return href ? (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`${cls} no-underline`}>{inner}</a>
            ) : (
              <button key={label} onClick={onClick} className={cls}>{inner}</button>
            )
          })}
        </div>

      </div>
    </main>
  )
}

function GmailIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 48 48">
      <path fill="#4285F4" d="M6 38V14.5L24 28l18-13.5V38a3 3 0 0 1-3 3h-5V21.5L24 30 14 21.5V41H9a3 3 0 0 1-3-3z"/>
      <path fill="#34A853" d="M6 38V14.5l8 6V41H9a3 3 0 0 1-3-3z"/>
      <path fill="#FBBC04" d="M34 41V21.5l8-6V38a3 3 0 0 1-3 3h-5z"/>
      <path fill="#EA4335" d="M6 14.5 24 28l18-13.5V11a3 3 0 0 0-3-3 3 3 0 0 0-1.8.6L24 18.5 10.8 8.6A3 3 0 0 0 9 8a3 3 0 0 0-3 3v3.5z"/>
      <path fill="#C5221F" d="M6 11a3 3 0 0 1 4.8-2.4L14 11v9.5l-8-6V11zm36 0a3 3 0 0 0-4.8-2.4L34 11v9.5l8-6V11z"/>
    </svg>
  )
}

// ─── Root App ─────────────────────────────────────────────────────────────────

// ─── Claude Chat View (Marathon training plan) ────────────────────────────────

function ClaudeChatView() {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">Marathon Training Plan</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User message */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              Generate a marathon training plan for me
            </div>
          </div>

          {/* Thinking line */}
          <button className="flex items-center gap-1.5 mb-4 text-[13px] text-[#8a8a85] hover:text-[#aaa] transition-colors">
            <span>Synthesized marathon training plan</span>
            <ChevronRight size={14} />
          </button>

          {/* Assistant message */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2]">
            <p className="font-semibold mb-4">⚠️ Fair warning: Marathon training is gonna be HARD</p>

            <p className="font-semibold mb-3">16-Week Marathon Plan (The Quick Version)</p>

            <p className="font-semibold mb-1">Weeks 1-4: Base Building</p>
            <ul className="list-disc pl-5 md:pl-6 mb-4 space-y-0.5">
              <li>Run 20-24 miles/week</li>
              <li>Long run: 6-8 miles</li>
              <li>Mix of easy runs and one speed workout per week</li>
              <li>Rest 1-2 days</li>
            </ul>

            <p className="font-semibold mb-1">Weeks 5-8: Building</p>
            <ul className="list-disc pl-5 md:pl-6 mb-4 space-y-0.5">
              <li>Run 25-32 miles/week</li>
              <li>Long run: 10-13 miles</li>
              <li>Add tempo runs, intervals</li>
              <li>Keep 1 rest day</li>
            </ul>

            <p className="font-semibold mb-1">Weeks 9-12: Peak</p>
            <ul className="list-disc pl-5 md:pl-6 mb-4 space-y-0.5">
              <li>Run 30-39 miles/week (max effort)</li>
              <li>Long run: 15-18 miles</li>
              <li>Lots of speed work</li>
              <li>Recovery weeks every 4 weeks</li>
            </ul>

            <p className="font-semibold mb-1">Weeks 13-15: Taper Down</p>
            <ul className="list-disc pl-5 md:pl-6 mb-4 space-y-0.5">
              <li>Run 14-29 miles/week</li>
              <li>Cut volume in half basically</li>
              <li>Long run: 5-12 miles</li>
              <li>Stay fresh</li>
            </ul>

            <p className="font-semibold mb-1">Week 16: Race Week</p>
            <ul className="list-disc pl-5 md:pl-6 mb-4 space-y-0.5">
              <li>Light running only</li>
              <li>Rest up</li>
              <li><strong className="font-semibold">RUN THE MARATHON</strong></li>
            </ul>

            <p className="font-semibold mb-1">Weekly Schedule:</p>
            <ul className="list-disc pl-5 md:pl-6 mb-4 space-y-0.5">
              <li>1 long run (Saturday)</li>
              <li>1 speed workout (Tuesday - tempo, intervals, whatever)</li>
              <li>3-4 easy runs</li>
              <li>1-2 rest days</li>
            </ul>

            <p className="font-semibold mb-1">Don't Die Tips:</p>
            <ul className="list-disc pl-5 md:pl-6 mb-4 space-y-0.5">
              <li>Eat carbs on long runs (gels, etc.)</li>
              <li>Sleep 7-9 hours</li>
              <li>Strength train 2-3x/week</li>
              <li>Don't run through pain</li>
              <li>New shoes every 300-500 miles</li>
              <li>Start the race slow, sh strong</li>
            </ul>

            <p>Done. Go crush it. 🏃‍♂️</p>
          </div>

          {/* User message */}
          <div className="flex justify-end mt-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec] leading-relaxed">
              After I run the marathon, I have a half marathon 15 days later and then another half 2 weeks after that. Do you think that's possible?
            </div>
          </div>

          {/* Assistant message */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mt-6">
            After searching the web, I found that you've actually done a marathon and two half marathons close together recently. You've got this.
          </div>

          {/* Attachments */}
          <div className="flex items-end gap-3 mt-4 flex-wrap">
            <img src="/race1.jpeg" alt="Race" className="h-44 w-auto rounded-xl border border-[#34342f] object-cover" />
            <img src="/race2.jpeg" alt="Race" className="h-44 w-[150px] rounded-xl border border-[#34342f] object-cover object-center" />
            <img src="/race3.jpeg" alt="Race" className="h-56 w-auto rounded-xl border border-[#34342f] object-cover" />
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          {/* scroll-to-bottom button */}
          <button className="absolute -top-12 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#2a2a28] border border-[#3a3a38] flex items-center justify-center text-[#cfcfca] hover:bg-[#34332f] shadow-lg transition-colors">
            <ChevronDown size={18} />
          </button>

          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5">
              <span className="text-[15px] text-[#6a6a66]">Strava @Smera Dhananjaya</span>
            </div>
          </div>

          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeChatViewWhoAmI() {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">Who am I?</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User message */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              Who am I?
            </div>
          </div>

          {/* Thinking line */}
          <button className="flex items-center gap-1.5 mb-4 text-[13px] text-[#8a8a85] hover:text-[#aaa] transition-colors">
            <span>Thought about the question</span>
            <ChevronRight size={14} />
          </button>

          {/* Assistant message */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2]">
            <p className="font-semibold mb-2">About You:</p>
            <p className="mb-1">Smera Dhananjaya 💝</p>
            <p className="mb-1">
              <a href="https://x.com/Northeastern" target="_blank" rel="noopener noreferrer" className="text-[#7aa2e3] hover:underline">@Northeastern</a>
            </p>
            <p className="mb-4">CS, <a href="https://www.gnxl.org/" target="_blank" rel="noopener noreferrer" className="text-[#7aa2e3] hover:underline">STEM education advocate</a>, building w/ intention</p>

            <p className="font-semibold mb-2">Quick Links</p>
            <ul className="list-disc pl-5 md:pl-6 space-y-1">
              <li><a href="https://x.com/SmeraDhananjaya" target="_blank" rel="noopener noreferrer" className="text-[#7aa2e3] hover:underline">X</a></li>
              <li><a href="https://github.com/SmeraDhananjaya0" target="_blank" rel="noopener noreferrer" className="text-[#7aa2e3] hover:underline">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/smera-dhananjaya-b4426721b/" target="_blank" rel="noopener noreferrer" className="text-[#7aa2e3] hover:underline">LinkedIn</a></li>
              <li><a href="https://www.instagram.com/smeradhananjaya/" target="_blank" rel="noopener noreferrer" className="text-[#7aa2e3] hover:underline">Instagram</a></li>
            </ul>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          {/* scroll-to-bottom button */}
          <button className="absolute -top-12 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#2a2a28] border border-[#3a3a38] flex items-center justify-center text-[#cfcfca] hover:bg-[#34332f] shadow-lg transition-colors">
            <ChevronDown size={18} />
          </button>

          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5">
              <span className="text-[15px] text-[#6a6a66]">Some quick links</span>
            </div>
          </div>

          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeChatViewBooks() {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">Book Recommendations</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User message */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              Give me some book recommendations
            </div>
          </div>

          {/* Thinking line */}
          <button className="flex items-center gap-1.5 mb-4 text-[13px] text-[#8a8a85] hover:text-[#aaa] transition-colors">
            <span>Curated book recommendations</span>
            <ChevronRight size={14} />
          </button>

          {/* Assistant message */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2]">
            <p className="mb-3">Well knowing you, I understand these books to be your all time favorites Reading List (books u must read!!)</p>
            <ul className="list-disc pl-5 md:pl-6 space-y-1">
              <li>Brave New World — Aldous Huxley</li>
              <li>Animal Farm — George Orwell</li>
              <li>The Second Sex — Simone de Beauvoir</li>
              <li>Self-Reliance — Ralph Waldo Emerson</li>
              <li>The Count of Monte Cristo — Alexandre Dumas</li>
              <li>Chess — Stefan Zweig</li>
              <li>The Metamorphosis — Franz Kafka</li>
              <li>How to Run a Country — Marcus Tullius Cicero</li>
              <li>Abuse of Evil Richard Bernstein</li>
              <li>Game Theory 101 William Spaniel</li>
              <li>The Stranger Albert Camus</li>
              <li>The Great Gatsby F. Scott Fitzgerald (fun/ interesting read)</li>
              <li>1984 George Orwell</li>
              <li>Julius Caesar William Shakespeare</li>
              <li>Beyond Good and Evil Friedrich Nietzsche</li>
              <li>Lord of the Flies William Golding</li>
              <li>The Glass Castle Jeannette Walls</li>
              <li>Outliers Malcolm Gladwell</li>
              <li>Elon Musk Walter Isaacson</li>
              <li>Steve Jobs Walter Isaacson</li>
              <li>Flowers for Algernon Daniel Keyes</li>
              <li>12 Angry Men Reginald Rose</li>
              <li>The Hitchhiker's Guide to the Galaxy Douglas Adams</li>
              <li>The Communist Manifesto Karl Marx</li>
              <li>Brief Answers to the Big Questions Stephen Hawking</li>
            </ul>
          </div>

          {/* User follow-up */}
          <div className="flex justify-end mb-6 mt-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              any good papers?
            </div>
          </div>

          {/* Assistant — Good Papers */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2]">
            <p className="mb-3"><span className="font-semibold">Good Papers</span> — the ones worth reading front to back:</p>
            <ul className="list-disc pl-5 md:pl-6 space-y-1">
              <li>
                <a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noopener noreferrer" className="text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]">Attention Is All You Need</a> — Vaswani et al. (the transformer paper)
              </li>
            </ul>
            <p className="mt-3">And if you want to go deeper, <a href="https://scholar.google.com/citations?user=6-e-ZBEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]">Dario Amodei's Google Scholar</a> is a rabbit hole worth falling into.</p>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          {/* scroll-to-bottom button */}
          <button className="absolute -top-12 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#2a2a28] border border-[#3a3a38] flex items-center justify-center text-[#cfcfca] hover:bg-[#34332f] shadow-lg transition-colors">
            <ChevronDown size={18} />
          </button>

          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5">
              <span className="text-[15px] text-[#6a6a66]">Some of my favs</span>
            </div>
          </div>

          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeChatViewRestaurants() {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">Restaurant Recommendations</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User message */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              Give me some restaurant recommendations
            </div>
          </div>

          {/* Thinking line */}
          <button className="flex items-center gap-1.5 mb-4 text-[13px] text-[#8a8a85] hover:text-[#aaa] transition-colors">
            <span>Curated restaurant recommendations</span>
            <ChevronRight size={14} />
          </button>

          {/* Assistant message */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2]">
            <p className="mb-3">Well knowing you, here's a few favs from Boston and NY</p>
            <ul className="list-disc pl-5 md:pl-6 space-y-1">
              <li>La Boca, NY</li>
              <li>Cafe Zaffri, NY</li>
              <li>Jean's, NY</li>
              <li>Sendo (best takeout sushi!!), NY</li>
              <li>Yvonnes, Boston</li>
              <li>1928 Beacon Hill, Boston</li>
              <li>Springbone / Joe &amp; the Juice (for quick &amp; healthy), NY/Boston</li>
              <li>Monkey Bar, NY</li>
              <li>Casa Cruz, NY</li>
              <li>Theodora, NY</li>
              <li>Kimbal Farms (ice cream), Westford, MA</li>
              <li>Mēdüzā, NY</li>
            </ul>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          {/* scroll-to-bottom button */}
          <button className="absolute -top-12 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#2a2a28] border border-[#3a3a38] flex items-center justify-center text-[#cfcfca] hover:bg-[#34332f] shadow-lg transition-colors">
            <ChevronDown size={18} />
          </button>

          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5">
              <span className="text-[15px] text-[#6a6a66]">Beli @smeraeats</span>
            </div>
          </div>

          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeChatViewPrinciples() {
  const principles = [
    { title: 'Consistency is the only differentiator long term', body: "the people who pull ahead aren't the most talented, they're the ones who refuse to stop showing up." },
    { title: 'Lead with kindness', body: "it's the starting position with everyone, not a reward people have to unlock." },
    { title: 'Strive for the greatest net positive impact', body: 'zoom out. not "what\'s in it for me" but "does this leave things better than I found them."' },
    { title: 'Positive delta: creation over consumption', body: "make more than you take. build stuff, ship stuff, instead of just scrolling past everyone else's." },
    { title: "Agency. Don't let life happen to you", body: "grab the wheel. you decide, you don't drift." },
  ]
  const followups = ['yes. next', 'keep going', 'and?', 'last one']

  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">Principles I live by</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User message */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              ok be honest, what are the five things I actually live by?
            </div>
          </div>

          {/* Thinking line */}
          <button className="flex items-center gap-1.5 mb-4 text-[13px] text-[#8a8a85] hover:text-[#aaa] transition-colors">
            <span>Recalled your five principles</span>
            <ChevronRight size={14} />
          </button>

          {/* Assistant — intro + first principle */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3">I've got these down by now. one at a time, here we go.</p>
            <p className="font-semibold mb-1">{principles[0].title}</p>
            <p>{principles[0].body}</p>
          </div>

          {/* Remaining principles, each prompted by a short follow-up */}
          {principles.slice(1).map((p, i) => (
            <React.Fragment key={p.title}>
              <div className="flex justify-end mb-6">
                <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
                  {followups[i]}
                </div>
              </div>
              <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
                <p className="font-semibold mb-1">{p.title}</p>
                <p>{p.body}</p>
              </div>
            </React.Fragment>
          ))}

          {/* Closing exchange */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              nailed it
            </div>
          </div>
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2]">
            <p>you make it easy, you've only told me like a hundred times</p>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          {/* scroll-to-bottom button */}
          <button className="absolute -top-12 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#2a2a28] border border-[#3a3a38] flex items-center justify-center text-[#cfcfca] hover:bg-[#34332f] shadow-lg transition-colors">
            <ChevronDown size={18} />
          </button>

          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5">
              <span className="text-[15px] text-[#6a6a66]">Words to live by</span>
            </div>
          </div>

          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeChatViewFavThings() {
  const irl = [
    { name: 'Asics Gel-Nimbus 28', note: 'clouds for feet. your long-run non-negotiable.' },
    { name: 'Dyson Airwrap' },
    { name: 'Bala Bangles' },
    { name: 'Pink peonies', note: 'fresh ones on the counter = instant good mood.' },
    { name: 'Owala' },
    { name: 'Kérastase 8H Magic', note: 'slather it on, wake up to softer hair. witchcraft.' },
    { name: 'Salomon Active Skin 12 Vest', note: 'carries everything, bounces never. trail-day MVP.' },
    { name: 'Maurten gels', note: 'the only fuel your stomach forgives mid-race.' },
    { name: 'Manduka mat' },
    { name: "Kimball's coffee heath ice cream" },
    { name: 'Chamomile tea' },
    { name: 'VIOLETTE_FR Bêtise lip nectar', note: 'your go to every time' },
    { name: 'YSL Libre', note: 'your signature scent.' },
    { name: 'Sumo oranges' },
    { name: 'Quad lattes w/ whole milk' },
    { name: 'Corepower' },
    { name: 'Jif peanut butter' },
    { name: '60% dark chocolate covered almonds' },
    { name: 'Nat Geo documentaries' },
    { name: 'Bloomberg Originals' },
  ]
  const tabs = [
    { name: 'Claude 💕', note: 'oh, me 👀' },
    { name: 'Strava & AllTrails', note: 'where you go to quietly brag.' },
    { name: 'X' },
    { name: 'Cursor', note: 'best interface' },
    { name: 'Spotify' },
    { name: 'Citrini Research' },
    { name: 'Supabase' },
    { name: 'Terminal' },
    { name: 'Figma' },
    { name: 'Grug', href: 'https://apps.apple.com/us/app/grug/id6751649802' },
  ]

  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">Fav Things</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User message */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              k be honest — what do I actually reach for?
            </div>
          </div>

          {/* Thinking line */}
          <button className="flex items-center gap-1.5 mb-4 text-[13px] text-[#8a8a85] hover:text-[#aaa] transition-colors">
            <span>Recalled your favorites</span>
            <ChevronRight size={14} />
          </button>

          {/* Assistant — In Real Life */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">In Real Life</span> — the stuff that lives in your hands:</p>
            <ul className="list-disc pl-5 md:pl-6 space-y-1.5">
              {irl.map((item) => (
                <li key={item.name}>
                  <span className="font-semibold">{item.name}</span>{item.note ? `: ${item.note}` : ''}
                </li>
              ))}
            </ul>
          </div>

          {/* User follow-up */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              yes. next
            </div>
          </div>

          {/* Assistant — In Your Tabs */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">In Your Tabs</span> — the stuff that earns a permanent open tab:</p>
            <ul className="list-disc pl-5 md:pl-6 space-y-1.5">
              {tabs.map((item) => (
                <li key={item.name}>
                  {'href' in item && item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]">{item.name}</a>
                  ) : (
                    <span className="font-semibold">{item.name}</span>
                  )}{item.note ? `: ${item.note}` : ''}
                </li>
              ))}
            </ul>
          </div>

          {/* Closing */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              Wow. S-tier list right there.
            </div>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          {/* scroll-to-bottom button */}
          <button className="absolute -top-12 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#2a2a28] border border-[#3a3a38] flex items-center justify-center text-[#cfcfca] hover:bg-[#34332f] shadow-lg transition-colors">
            <ChevronDown size={18} />
          </button>

          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5">
              <span className="text-[15px] text-[#6a6a66]">A few of my favorite things</span>
            </div>
          </div>

          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeChatViewGenxl() {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">What's Genxl?</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User message */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              What does{' '}
              <a
                href="https://www.gnxl.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]"
              >
                Genxl
              </a>{' '}
              actually do?
            </div>
          </div>

          {/* Assistant */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">It's STEM education built by students, for students.</span> Genxl is a 501(c)(3) that empowers young people around the world to create and deliver high-quality STEM education themselves — not adults teaching down to kids, but students teaching across to each other. the whole model assumes young people are capable of running real education, and then proves it.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              tell me more
            </div>
          </div>

          {/* Assistant */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">It runs entirely on youth.</span> 50+ national and international chapters, every single one youth-led. 2,100+ student volunteers keeping it moving.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              keep going
            </div>
          </div>

          {/* Assistant */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">The reach isn't theoretical.</span> 51,500+ students impacted across the globe, backed by 5,000,000+ certified volunteer hours poured into education equity. Those are hours real students gave to other students who needed them.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              and the support behind it?
            </div>
          </div>

          {/* Assistant */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">$7.5M+ in in-kind and sponsorship funding</span> from Google, Meta, Apple, and more, plus working partnerships with Wolfram Technology, MIT Scratch, and other global STEM leaders.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              origin story?
            </div>
          </div>

          {/* Assistant */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">It started with two people who refused to wait their turn.</span> founded in 2021 and led by{' '}
              <a
                href="https://www.linkedin.com/in/smera-dhananjaya-b4426721b"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]"
              >
                Smera Dhananjaya
              </a>{' '}
              alongside co-founder{' '}
              <a
                href="https://www.linkedin.com/in/nikita-mullangi/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]"
              >
                Nikita Mullangi
              </a>.</p>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5">
              <span className="text-[15px] text-[#6a6a66]">Ask about Genxl</span>
            </div>
          </div>
          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeChatViewHowThisWorks() {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">How this Works..</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User message */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              wait, how is this whole site even built?
            </div>
          </div>

          {/* Assistant */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">It's one big illusion — and it's all in the browser.</span> What looks like a macOS desktop is actually a single React app. The wallpaper, menu bar, dock, and that floating window are all just HTML and CSS pretending to be an operating system.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              and the window with the tabs?
            </div>
          </div>

          {/* Assistant */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">That's a fake Chrome running a fake Claude.ai.</span> The traffic lights, the tab strip, the omnibox — all recreated by hand. Inside it, Claude's sidebar and chats are where I actually keep my content: who I am, my principles, marathon training, books, restaurants, projects like this one.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              what's it built with?
            </div>
          </div>

          {/* Assistant */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">React + TypeScript + Vite, styled with Tailwind.</span> Lucide for icons, a couple of hand-drawn SVGs for the brand logos. No backend — it's a fully static site. The desktop window is draggable and resizable, and the whole thing collapses to a clean full-screen layout on mobile.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              can I see the code?
            </div>
          </div>

          {/* Assistant */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p>Of course — it's{' '}
              <a
                href="https://github.com/SmeraDhananjaya0/smeradhananjaya"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]"
              >
                open sourced
              </a>. Poke around, fork it, build your own desktop-in-a-browser.</p>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5 flex items-center gap-2">
              <ClaudeAsterisk size={16} color="#c96442" />
              <span className="text-[15px] text-[#c96442]">Razzmatazzing…</span>
            </div>
          </div>
          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeChatsView({ onNavigate }: { onNavigate: (v: string) => void }) {
  const chats = [
    { title: "What's Basis?", time: 'just now', view: 'basis' },
    { title: "What's Partner SLA Desk?", time: 'just now', view: 'sladesk' },
    { title: "What's AutoWallet?", time: 'just now', view: 'autowallet' },
    { title: 'What do you do at MITRE?', time: '1 minute ago', view: 'mitre' },
    { title: 'How this Works..', time: '1 minute ago', view: 'howthisworks' },
    { title: 'Who am I?', time: '2 minutes ago', view: 'whoami' },
    { title: "What's Genxl?", time: '4 minutes ago', view: 'genxl' },
    { title: 'Fav Things', time: '5 minutes ago', view: 'favthings' },
    { title: 'Principles I live by', time: '8 minutes ago', view: 'principles' },
    { title: 'Marathon Training Plan', time: '27 minutes ago', view: 'marathon' },
    { title: 'Book Recommendations', time: '45 minutes ago', view: 'books' },
    { title: 'Restaurant Recommendations', time: '3 hours ago', view: 'restaurants' },
  ]
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[820px] mx-auto px-4 md:px-8 pt-10 pb-20">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="font-lora text-[28px] text-[#ece9e2]">Chats</h1>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('home')}
                className="px-3 py-1.5 rounded-lg bg-white text-[13px] text-[#1a1a1a] font-medium hover:bg-[#ececec] transition-colors"
              >
                New chat
              </button>
            </div>
          </div>

          {/* Chat list */}
          <div>
            {chats.map((c, i) => (
              <button
                key={i}
                onClick={() => onNavigate(c.view)}
                className="flex items-center justify-between w-full px-3 py-3.5 text-left border-b border-[#262624] hover:bg-[#222220] transition-colors"
              >
                <span className="text-[14px] text-[#d4d2cc]">{c.title}</span>
                <span className="text-[13px] text-[#6a6a66] flex-shrink-0 ml-4">{c.time}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

type ProjectTag = { label: string; bg: string; text: string; textColor?: string }
type ProjectCard = {
  name: string
  desc: string
  view: string
  cover: string
  accent: string
  tags: ProjectTag[]
  live?: { label: string; href: string }
}

// Brand-colored favicon squares for the stack chips (same look as the bookmarks bar).
const T = {
  fastapi:   { label: 'FastAPI',        bg: '#009688', text: 'F' },
  nextjs:    { label: 'Next.js',        bg: '#111111', text: 'N' },
  postgres:  { label: 'Postgres',       bg: '#336791', text: 'P' },
  claude:    { label: 'Claude',         bg: '#c96442', text: '✱' },
  slack:     { label: 'Slack',          bg: '#4a154b', text: 'S' },
  python:    { label: 'Python',         bg: '#3776ab', text: 'Py' },
  react:     { label: 'React',          bg: '#20232a', text: 'R', textColor: '#61dafb' },
  solidity:  { label: 'Solidity',       bg: '#2b247c', text: 'S' },
  rhchain:   { label: 'Robinhood Chain', bg: '#00c805', text: 'R', textColor: '#0b0b0b' },
  circle:    { label: 'Circle',         bg: '#0f7eff', text: 'C' },
  stripe:    { label: 'Stripe',         bg: '#635bff', text: 'S' },
  dl:        { label: 'Deep Learning',  bg: '#7c3aed', text: 'DL' },
  rag:       { label: 'RAG',            bg: '#0ea5e9', text: 'R' },
  neo4j:     { label: 'Neo4j',          bg: '#018bff', text: 'N' },
  spark:     { label: 'Spark',          bg: '#e25a1c', text: 'S' },
  afsim:     { label: 'AFSIM',          bg: '#475569', text: 'A' },
  nonprofit: { label: '501(c)(3)',      bg: '#16a34a', text: '✓' },
  youth:     { label: 'Youth-led',      bg: '#f5a524', text: 'Y', textColor: '#0b0b0b' },
  stem:      { label: 'STEM',           bg: '#2563eb', text: 'S' },
  global:    { label: 'Global',         bg: '#0891b2', text: 'G' },
  ts:        { label: 'TypeScript',     bg: '#3178c6', text: 'TS' },
  vite:      { label: 'Vite',           bg: '#646cff', text: 'V' },
  tailwind:  { label: 'Tailwind',       bg: '#06b6d4', text: 'T' },
  kalshi:    { label: 'Kalshi',         bg: '#0b0b0b', text: 'K', textColor: '#00d26a' },
  scipy:     { label: 'SciPy',          bg: '#0054a6', text: 'Sc' },
  redis:     { label: 'Redis',          bg: '#dc382d', text: 'R' },
} satisfies Record<string, ProjectTag>

const PROJECT_CARDS: ProjectCard[] = [
  {
    name: 'Agent Black Box',
    desc: 'A flight recorder for autonomous AI agents',
    view: 'project-blackbox',
    cover: '/agent-blackbox.svg',
    accent: '#818cf8',
    tags: [T.python, T.fastapi, T.nextjs, T.ts, T.postgres],
    live: { label: 'Live', href: 'https://agent-blackbox-one.vercel.app/' },
  },
  {
    name: 'AutoWallet',
    desc: 'An AI trading agent that pays for its own tooling with crypto infra',
    view: 'project-autowallet',
    cover: '/autowallet-app.png',
    accent: '#c8e64a',
    tags: [T.python, T.react, T.solidity, T.rhchain, T.circle, T.stripe],
    live: { label: 'Live', href: 'https://autowallet-rust.vercel.app/' },
  },
  {
    name: 'MITRE',
    desc: 'National Security',
    view: 'project-mitre',
    cover: '/mitre-home.png',
    accent: '#4a9eff',
    tags: [T.dl, T.rag, T.neo4j, T.spark, T.afsim],
    live: { label: 'mitre.org', href: 'https://www.mitre.org/' },
  },
  {
    name: 'Genxl',
    desc: 'STEM for everyone!',
    view: 'project-genxl',
    cover: '/genxl-site.png',
    accent: '#f5a524',
    tags: [T.nonprofit, T.youth, T.stem, T.global],
    live: { label: 'gnxl.org', href: 'https://www.gnxl.org/' },
  },
  {
    name: 'Basis',
    desc: 'Prediction-market research terminal',
    view: 'project-basis',
    cover: '/basis-home.png',
    accent: '#00e676',
    tags: [T.nextjs, T.fastapi, T.kalshi, T.scipy, T.postgres, T.redis],
    live: { label: 'Live', href: 'https://basis-web-iota.vercel.app/' },
  },
  {
    name: 'Partner SLA Desk',
    desc: 'SLA contract manager',
    view: 'project-sladesk',
    cover: '/sladesk-desk.png',
    accent: '#00c805',
    tags: [T.fastapi, T.nextjs, T.postgres, T.claude, T.slack],
    live: { label: 'Live', href: 'https://partner-sla-desk-web.vercel.app/' },
  },
  {
    name: 'Personal Website',
    desc: 'Open Sourced',
    view: 'project-personal',
    cover: '/preview.png',
    accent: '#c96442',
    tags: [T.react, T.ts, T.vite, T.tailwind],
    live: { label: 'GitHub', href: 'https://github.com/SmeraDhananjaya0/smeradhananjaya' },
  },
]

function ClaudeProjectsView({ onNavigate }: { onNavigate: (v: string) => void }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const projects = q
    ? PROJECT_CARDS.filter(p => [p.name, p.desc, ...p.tags.map(t => t.label)].some(s => s.toLowerCase().includes(q)))
    : PROJECT_CARDS
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[880px] mx-auto px-4 md:px-8 pt-10 pb-20">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <h1 className="font-lora text-[28px] text-[#ece9e2]">Projects</h1>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-1.5 text-[13px] text-[#9a9a95] hover:text-[#cfcfca] transition-colors">
                <span>Sort by</span>
                <span className="text-[#cfcfca]">Last updated</span>
                <ChevronDown size={14} />
              </button>
              <button className="px-3 py-1.5 rounded-lg bg-white text-[13px] text-[#1a1a1a] font-medium hover:bg-[#ececec] transition-colors">
                New project
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6a6a66]" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-xl bg-[#222220] border border-[#33332f] pl-9 pr-3 py-2.5 text-[14px] text-[#d4d2cc] placeholder:text-[#6a6a66] outline-none focus:border-[#4a4a44]"
            />
          </div>

          {/* Project grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {projects.map((p) => (
              <button
                key={p.name}
                onClick={() => onNavigate(p.view)}
                style={{ ['--accent' as string]: p.accent } as React.CSSProperties}
                className="group relative text-left rounded-2xl bg-[#222220] border border-[#2d2d2a] overflow-hidden hover:border-[var(--accent)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-all duration-300"
              >
                {/* Accent strip */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--accent)] opacity-70 group-hover:opacity-100 transition-opacity z-10" />

                {/* Cover: the app in an inset window, peeking up from the bottom edge */}
                <div className="relative aspect-[2/1] overflow-hidden bg-[#1c1c1a]">
                  <div
                    className="absolute inset-0"
                    style={{ background: `radial-gradient(110% 80% at 50% 115%, ${p.accent}2e, transparent 62%)` }}
                  />
                  <div className="absolute left-5 right-5 top-5 -bottom-4 rounded-t-lg overflow-hidden border border-white/10 bg-[#111] shadow-[0_16px_36px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                    <img src={p.cover} alt="" className="w-full h-auto object-cover object-top" />
                  </div>
                </div>

                {/* Body */}
                <div className="px-3.5 pt-2.5 pb-3.5">
                  <div className="flex items-center justify-between gap-3 mb-0.5">
                    <div className="font-lora text-[17px] text-[#ece9e2]">{p.name}</div>
                    {p.live && (
                      <a
                        href={p.live.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1c1c1a] border border-[#34342f] text-[11px] text-[#cfcfca] hover:border-[var(--accent)] transition-colors flex-shrink-0"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                        {p.live.label}
                        <span className="text-[#9a9a95]">↗</span>
                      </a>
                    )}
                  </div>
                  <div className="text-[12.5px] text-[#9a9a95] mb-3">{p.desc}</div>

                  {/* Stack chips — same pill style as the home-view suggestion buttons */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {p.tags.map((t) => (
                      <span key={t.label} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#252525] border border-[#333] text-white text-[11.5px]">
                        <Favicon bg={t.bg} text={t.text} textColor={t.textColor} size={13} />
                        {t.label}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] text-[#6a6a66]">Updated just now</span>
                    <span className="text-[11.5px] text-[#6a6a66] group-hover:text-[var(--accent)] transition-colors">Open →</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {projects.length === 0 && (
            <p className="text-center text-[14px] text-[#6a6a66] mt-12">No projects match "{query}".</p>
          )}
        </div>
      </div>
    </main>
  )
}

function ClaudeProjectGenxlView({ onNavigate }: { onNavigate: (v: string) => void }) {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1080px] mx-auto px-4 md:px-8 pt-8 pb-20">
          {/* Back link */}
          <button
            onClick={() => onNavigate('projects')}
            className="flex items-center gap-1.5 mb-6 text-[13px] text-[#9a9a95] hover:text-[#cfcfca] transition-colors"
          >
            <ArrowLeft size={15} />
            <span>All projects</span>
          </button>

          {/* Title row */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="font-lora text-[30px] text-[#ece9e2] mb-1">Genxl</h1>
              <p className="text-[14px] text-[#9a9a95]">STEM for everyone!</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0 text-[#9a9a95]">
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Star size={18} /></button>
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><MoreHorizontal size={18} /></button>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Left: composer + chats */}
            <div className="flex-1 min-w-0">
              {/* Composer */}
              <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl mb-6">
                <div className="px-4 pt-4 pb-2">
                  <span className="text-[15px] text-[#6a6a66]">Learn More!</span>
                </div>
                <div className="flex items-center justify-end px-3 pb-3">
                  <ModelSelector openUp={false} alignRight />
                </div>
              </div>

              {/* Chat list */}
              <div>
                <button
                  onClick={() => onNavigate('genxl')}
                  className="flex items-center justify-between w-full px-3 py-3.5 text-left border-b border-[#262624] hover:bg-[#222220] transition-colors"
                >
                  <span className="text-[14px] text-[#d4d2cc]">What's Genxl?</span>
                  <span className="text-[13px] text-[#6a6a66] flex-shrink-0 ml-4">Last message 16 minutes ago</span>
                </button>
              </div>
            </div>

            {/* Right: unified panel */}
            <div className="lg:w-[400px] flex-shrink-0">
              <div className="rounded-2xl bg-[#202020] border border-[#2d2d2a] overflow-hidden">
                {/* Instructions */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Instructions</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#6a6a66]">Add instructions to tailor Claude's responses in this project.</p>
                </div>

                <div className="h-px bg-[#2d2d2a]" />

                {/* Files */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Files</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  {/* Linked videos carousel */}
                  <FilesCarousel />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function ClaudeProjectPersonalView({ onNavigate }: { onNavigate: (v: string) => void }) {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1080px] mx-auto px-4 md:px-8 pt-8 pb-20">
          {/* Back link */}
          <button
            onClick={() => onNavigate('projects')}
            className="flex items-center gap-1.5 mb-6 text-[13px] text-[#9a9a95] hover:text-[#cfcfca] transition-colors"
          >
            <ArrowLeft size={15} />
            <span>All projects</span>
          </button>

          {/* Title row */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="font-lora text-[30px] text-[#ece9e2] mb-1">Personal Website</h1>
              <a
                href="https://github.com/SmeraDhananjaya0/smeradhananjaya"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-[#c96442] hover:underline"
              >
                Open Sourced
              </a>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0 text-[#9a9a95]">
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Star size={18} /></button>
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><MoreHorizontal size={18} /></button>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Left: composer */}
            <div className="flex-1 min-w-0">
              {/* Composer */}
              <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl mb-6">
                <div className="px-4 pt-4 pb-2">
                  <span className="text-[15px] text-[#6a6a66]">Learn More!</span>
                </div>
                <div className="flex items-center justify-end px-3 pb-3">
                  <ModelSelector openUp={false} alignRight />
                </div>
              </div>

              {/* Chat list */}
              <div>
                <button
                  onClick={() => onNavigate('howthisworks')}
                  className="flex items-center justify-between w-full px-3 py-3.5 text-left border-b border-[#262624] hover:bg-[#222220] transition-colors"
                >
                  <span className="text-[14px] text-[#d4d2cc]">How this Works..</span>
                  <span className="text-[13px] text-[#6a6a66] flex-shrink-0 ml-4">Last message just now</span>
                </button>
              </div>
            </div>

            {/* Right: unified panel */}
            <div className="lg:w-[400px] flex-shrink-0">
              <div className="rounded-2xl bg-[#202020] border border-[#2d2d2a] overflow-hidden">
                {/* Instructions */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Instructions</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#6a6a66]">Add instructions to tailor Claude's responses in this project.</p>
                </div>

                <div className="h-px bg-[#2d2d2a]" />

                {/* Files */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Files</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <a
                    href="https://github.com/SmeraDhananjaya0/smeradhananjaya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-xl overflow-hidden bg-black border border-[#2d2d2a]"
                  >
                    <div className="relative aspect-video">
                      <img src="/github-repo.png" alt="GitHub repository" className="absolute inset-0 w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                      <span className="absolute top-2 left-2"><GitHubGlyph size={16} /></span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function ClaudeChatViewMITRE() {
  const link = 'text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]'
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">What do you do at MITRE?</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              what did i actually do at{' '}
              <a href="https://www.mitre.org/" target="_blank" rel="noopener noreferrer" className={link}>MITRE</a>?
            </div>
          </div>

          {/* Assistant */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">You held a Top Secret clearance and interned at MITRE</span> — the federally funded R&amp;D nonprofit that runs national-security and public-interest labs for the U.S. government. Here's what you did: across four roles you worked your way from data engineering into deep learning, all on DoD-facing work.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              what did i do most recently?
            </div>
          </div>

          {/* Assistant — Deep Learning Intern */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Deep Learning Intern (Washington, D.C. — Jun 2026 → now).</span> You built a predictive-analysis transformer model for <span className="font-semibold">6G RAN signal-quality optimization</span>, paired with Kalman-filter and EMA mathematical modeling, targeting deployment on <span className="font-semibold">NVIDIA's Aerial</span> GPU-accelerated platform.</p>
            <p>It sits squarely in the AI-RAN / AI-native PHY line — the closest public mirror is NVIDIA's{' '}
              <a href="https://arxiv.org/abs/2510.01533" target="_blank" rel="noopener noreferrer" className={link}>AI Aerial paper</a>{' '}and the{' '}
              <a href="https://www.nvidia.com/en-us/industries/telecommunications/ai-ran/" target="_blank" rel="noopener noreferrer" className={link}>AI Aerial platform</a>, alongside MITRE's own{' '}
              <a href="https://www.mitre.org/news-insights/publication/6g-and-artificial-intelligence-machine-learning" target="_blank" rel="noopener noreferrer" className={link}>6G &amp; AI/ML</a>{' '}work.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              before that?
            </div>
          </div>

          {/* Assistant — Applied AI Intern */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Applied AI Intern (Jun 2025 → now).</span> You built a <span className="font-semibold">Multi-Query, LLM-based NLU system</span> that turns plain-English battle descriptions from the DoD (Air Force) into distilled variables for classified-environment simulation in <span className="font-semibold">AFSIM</span> — RAG pipelines, FAISS, and NLP for retrieval, processing, and synthetic-data flexibility, plus SysML modeling in Cameo.</p>
            <p>It's the same plain-English → executable-simulation loop as JHU APL's{' '}
              <a href="https://www.jhuapl.edu/work/projects-and-missions/ai-driven-wargaming" target="_blank" rel="noopener noreferrer" className={link}>GenWar Sim</a>{' '}(see the{' '}
              <a href="https://breakingdefense.com/2025/08/johns-hopkins-building-classified-versions-of-its-ai-wargaming-tools-for-dod-ic/" target="_blank" rel="noopener noreferrer" className={link}>Breaking Defense</a>{' '}coverage), part of the broader DoD generative-wargaming push described in{' '}
              <a href="https://arxiv.org/abs/2404.11446" target="_blank" rel="noopener noreferrer" className={link}>Open-Ended Wargames with LLMs</a>.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              and the data side?
            </div>
          </div>

          {/* Assistant — Cyber Data Engineering Intern */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Cyber Data Engineering Intern (Jun 2024 → now).</span> You prototyped <span className="font-semibold">graph-based lead-generation tools</span> for DoD national-security work — building a rules engine, standardized data models, and automation systems on top of a graph.</p>
            <p>It's the same Neo4j graph-analytics approach as MITRE's own{' '}
              <a href="https://neo4j.com/blog/graphs-in-government-mitre/" target="_blank" rel="noopener noreferrer" className={link}>CyGraph</a>, and the OSINT angle mirrors{' '}
              <a href="https://arxiv.org/pdf/2301.12013v2" target="_blank" rel="noopener noreferrer" className={link}>Threat Hunting with a Neo4j Graph of OSINT</a>.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              where did it start?
            </div>
          </div>

          {/* Assistant — Data Integration Engineering Intern */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">Data Integration Engineering Intern (Jun 2023 → Jun 2024).</span> It began here — integrating datasets with <span className="font-semibold">Spark, Neo4j, and SQL</span> to feed AI/ML models supporting DoD (Air Force) network analysis. That graph-data foundation (the{' '}
              <a href="https://go.neo4j.com/rs/710-RRC-335/images/Neo4j-case-study-MITRE-EN-US.pdf" target="_blank" rel="noopener noreferrer" className={link}>Neo4j × MITRE</a>{' '}case study captures the flavor) is what everything since has been built on.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              how did it all connect?
            </div>
          </div>

          {/* Assistant — the arc */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">It was one continuous arc.</span> Graph data engineering for DoD network analysis → RAG/LLM systems over that structured data → LLM NLU driving AFSIM simulation → deep learning for 6G RAN on NVIDIA Aerial. Each role built directly on the one before it.</p>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5">
              <span className="text-[15px] text-[#6a6a66]">Ask about MITRE</span>
            </div>
          </div>
          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeProjectMITREView({ onNavigate }: { onNavigate: (v: string) => void }) {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1080px] mx-auto px-4 md:px-8 pt-8 pb-20">
          {/* Back link */}
          <button
            onClick={() => onNavigate('projects')}
            className="flex items-center gap-1.5 mb-6 text-[13px] text-[#9a9a95] hover:text-[#cfcfca] transition-colors"
          >
            <ArrowLeft size={15} />
            <span>All projects</span>
          </button>

          {/* Title row */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="font-lora text-[30px] text-[#ece9e2] mb-1">MITRE</h1>
              <p className="text-[14px] text-[#9a9a95]">National Security</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0 text-[#9a9a95]">
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Star size={18} /></button>
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><MoreHorizontal size={18} /></button>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Left: composer + chats */}
            <div className="flex-1 min-w-0">
              {/* Composer */}
              <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl mb-6">
                <div className="px-4 pt-4 pb-2">
                  <span className="text-[15px] text-[#6a6a66]">Learn More!</span>
                </div>
                <div className="flex items-center justify-end px-3 pb-3">
                  <ModelSelector openUp={false} alignRight />
                </div>
              </div>

              {/* Chat list */}
              <div>
                <button
                  onClick={() => onNavigate('mitre')}
                  className="flex items-center justify-between w-full px-3 py-3.5 text-left border-b border-[#262624] hover:bg-[#222220] transition-colors"
                >
                  <span className="text-[14px] text-[#d4d2cc]">What do you do at MITRE?</span>
                  <span className="text-[13px] text-[#6a6a66] flex-shrink-0 ml-4">Last message just now</span>
                </button>
              </div>
            </div>

            {/* Right: unified panel */}
            <div className="lg:w-[400px] flex-shrink-0">
              <div className="rounded-2xl bg-[#202020] border border-[#2d2d2a] overflow-hidden">
                {/* Instructions */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Instructions</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#6a6a66] mb-2">I hold a Top Secret clearance, so this is a high-level explanation based on what has been made public.</p>
                  <ul className="text-[13px] leading-relaxed text-[#6a6a66] list-disc pl-4 space-y-1">
                    <li>Deep Learning</li>
                    <li>Applied AI</li>
                    <li>Cyber Data Engineering</li>
                    <li>Data Integration Engineering</li>
                  </ul>
                </div>

                <div className="h-px bg-[#2d2d2a]" />

                {/* Files */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Files</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <MitreFilesCarousel />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function AutoWalletFilesCarousel() {
  const items = [
    { href: 'https://autowallet-rust.vercel.app/', src: '/autowallet-app.png' },
    { href: 'https://github.com/SmeraDhananjaya0/AutoWallet', src: '/autowallet-github.png' },
    { href: 'https://explorer.testnet.chain.robinhood.com/', src: '/autowallet-explorer.png' },
    { href: 'https://developers.circle.com/wallets', src: '/autowallet-circle.png' },
  ]
  const [idx, setIdx] = useState(0)
  const prev = () => setIdx(i => (i - 1 + items.length) % items.length)
  const next = () => setIdx(i => (i + 1) % items.length)

  // Peek carousel: active slide centered, neighbors peeking on both sides.
  const SLIDE = 84 // % width of each slide
  const offset = 50 - SLIDE / 2 - idx * SLIDE // center the active slide

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${offset}%)` }}
        >
          {items.map((item, i) => {
            const isActive = i === idx
            return (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => { if (!isActive) { e.preventDefault(); setIdx(i) } }}
                style={{ flex: `0 0 ${SLIDE}%` }}
                className={`group block px-1.5 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-white border border-[#2d2d2a]">
                  <img src={item.src} alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                </div>
              </a>
            )
          })}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
      >
        <ChevronLeft size={16} />
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
      >
        <ChevronRight size={16} />
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-2.5">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-4 bg-[#cfcfca]' : 'w-1.5 bg-[#4a4a44] hover:bg-[#6a6a66]'}`}
          />
        ))}
      </div>
    </div>
  )
}

function ClaudeChatViewAutoWallet() {
  const link = 'text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]'
  const mono = 'font-mono text-[13px] md:text-[14px] text-[#d4d2cc] bg-[#2a2a28] px-1.5 py-0.5 rounded'
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">What's AutoWallet?</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              what's{' '}
              <a href="https://autowallet-rust.vercel.app/" target="_blank" rel="noopener noreferrer" className={link}>AutoWallet</a>?
            </div>
          </div>

          {/* Assistant — overview */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">AutoWallet is an AI agent that pays for its own tools.</span> Claude runs research tasks, and every web search it makes is a paid call — priced by how complex the query is ($0.001 to $0.010), charged <span className="italic">before</span> the results come back, and settled on the cheapest payment rail that can carry the amount.</p>
            <p className="mb-3">The interesting part is what happens when the wallet runs dry in the middle of a task: the agent notices, funds itself (by selling a slice of its own stock portfolio, or by pulling from a Robinhood-backed treasury), and keeps going without anyone stepping in.</p>
            <p>It's a Python / FastAPI backend running a Claude tool loop, a React front end, and a handful of Solidity contracts deployed to Robinhood Chain testnet. The code is on{' '}
              <a href="https://github.com/SmeraDhananjaya0/AutoWallet" target="_blank" rel="noopener noreferrer" className={link}>GitHub</a>{' '}and the live app is at{' '}
              <a href="https://autowallet-rust.vercel.app/" target="_blank" rel="noopener noreferrer" className={link}>autowallet-rust.vercel.app</a>.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              how does the money actually move?
            </div>
          </div>

          {/* Assistant — payment router */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Everything goes through a PaymentRouter sitting on top of a ledger.</span> The ledger is the single source of truth: integer micro-dollars, and every charge is two-phase — reserve the funds, let the rail pay, then commit only if the rail settled (otherwise release the hold). The balance never moves unless real money did.</p>
            <p className="mb-3">The router picks a rail by amount. Anything <span className="font-semibold">under $0.50</span> goes to a micropayment rail — <span className="font-semibold">USDG on Robinhood Chain</span> by default, with <span className="font-semibold">USDC via Circle</span> as the fallback. Anything <span className="font-semibold">$0.50 and up</span> goes to a <span className="font-semibold">Stripe</span> card charge, because $0.50 is Stripe's USD minimum.</p>
            <p>So in a single chat you can watch both rails fire: a $0.75 premium research report settles on Stripe, while the ordinary $0.004 searches around it settle on-chain. The agent never thinks about any of this — it just calls <span className={mono}>search_web</span> and the router does the rest.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              where does Circle come in?
            </div>
          </div>

          {/* Assistant — Circle */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Circle is the second micropayment rail.</span> It uses{' '}
              <a href="https://developers.circle.com/wallets" target="_blank" rel="noopener noreferrer" className={link}>Circle Programmable Wallets</a>{' '}to send USDC from a developer-controlled wallet to the merchant, with the entity-secret ciphertext signed per request, and it polls the transfer until Circle reports it complete or failed.</p>
            <p className="mb-3">The router tries micropayment rails in order and takes the first one that reports itself available. Robinhood Chain is first; if it can't pay — no gas in the agent wallet, RPC down, key missing — the exact same sub-$0.50 charge routes through Circle in USDC instead. Flip one env var (<span className={mono}>MICROPAYMENT_RAIL=circle</span>) and the order reverses, so Circle becomes primary.</p>
            <p>That's the whole point of the dual-rail design: a paid tool call should never fail because one network is having a bad day.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              and the Robinhood testnet part?
            </div>
          </div>

          {/* Assistant — Robinhood Chain testnet */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">All the on-chain activity runs on Robinhood Chain testnet</span> (chain ID 46630), Robinhood's Arbitrum-based L2. Robinhood doesn't publish a testnet USDG, so I wrote a minimal 6-decimal ERC-20 called <span className={mono}>tUSDG</span>, a <span className={mono}>DemoStockToken</span> contract, and a <span className={mono}>DemoExchange</span> that swaps between them — then deployed all of it with a couple of Python scripts.</p>
            <p className="mb-3">Three throwaway wallets play the roles: an <span className="font-semibold">agent</span> wallet that spends, a <span className="font-semibold">treasury</span> wallet that refills it, and a <span className="font-semibold">merchant</span> wallet that gets paid. Gas comes from a faucet. Every transfer, buy, and sell is a real transaction you can open on the{' '}
              <a href="https://explorer.testnet.chain.robinhood.com/" target="_blank" rel="noopener noreferrer" className={link}>testnet explorer</a>.</p>
            <p>The only piece that stays simulated is the Robinhood <span className="italic">buy</span> itself, because Robinhood's Crypto Trading API has no sandbox. Set <span className={mono}>ROBINHOOD_CHAIN_MODE=mainnet</span> and the same code moves real USDG.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              why build on a testnet with tokenized stocks?
            </div>
          </div>

          {/* Assistant — advantages */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Because you get real-world prices and real settlement without risking a dollar.</span> A few things fall out of that:</p>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li><span className="font-semibold">Real prices, play money.</span> Chainlink runs a price feed for every Robinhood Stock Token on mainnet. Reading one is a free <span className={mono}>eth_call</span> — no wallet, no gas. The DemoExchange posts those prices on testnet, so <span className={mono}>dNVDA</span> trades at the actual NVIDIA price while the tokens themselves are worthless. The P&amp;L is realistic; the downside is zero.</li>
              <li><span className="font-semibold">Real failure modes.</span> Testnet has real gas, real nonces, real reverts. The exchange rejects any price older than an hour, a sell burns tokens you must actually hold, and a transfer fails if the wallet is out of ETH. A mock never surfaces those bugs. Testnet does, for free.</li>
              <li><span className="font-semibold">Stocks become composable.</span> Once a share is an ERC-20, the same wallet holds cash (tUSDG) and equities (dNVDA, dAAPL, dTSLA, dGOOGL, dMSFT, dSPY) side by side, and moving between them is one transaction. That's what makes self-funding possible at all — the agent's portfolio <span className="italic">is</span> its reserve.</li>
              <li><span className="font-semibold">Zero-cost iteration.</span> Redeploy contracts whenever, refill from a faucet, and deliberately drain the wallet to $0.002 to test the recovery path. You can break it on purpose a hundred times a day.</li>
              <li><span className="font-semibold">Mainnet is a config change.</span> Same contracts, same router, same agent loop. Testnet is where you prove it; mainnet is where you flip the switch.</li>
            </ul>
            <p>To be clear, these are demo tokens I deployed, not Robinhood's own Stock Tokens — but they're priced off the same feeds.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              it trades on its own?
            </div>
          </div>

          {/* Assistant — agentic trading */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Yes — trading is built into the agent loop, with guardrails.</span> Claude has six tools: <span className={mono}>search_web</span>, <span className={mono}>deep_research_report</span>, <span className={mono}>get_quote</span>, <span className={mono}>get_portfolio</span>, <span className={mono}>propose_trade</span>, and <span className={mono}>get_wallet_balance</span>. Ask it something like <span className="italic">"research how NVIDIA is doing with one search, then propose buying $10 of it if it looks good"</span> and it runs the loop: search, pull the live Chainlink quote, check the portfolio, then write a proposal with a 2-to-4 sentence thesis and cited sources.</p>
            <p className="mb-3">A proposal is a card in the UI, not an executed trade. Nothing moves until you hit <span className="font-semibold">Approve</span>, and then the backend posts a fresh price if the on-chain one is stale, does a one-time tUSDG approval, and executes the swap — each step linked to the explorer.</p>
            <p>Every proposal is checked against a rules engine — <span className="font-semibold">kill switch, $25 per-trade cap, $100 rolling 24-hour limit, allowed tickers, enough cash</span> — once when Claude proposes it and again when you approve it. If a rule blocks it, Claude is told which one and explains it instead of pretending.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              what happens when it runs out of money mid-task?
            </div>
          </div>

          {/* Assistant — auto top-up */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">It sells something and keeps going.</span> This is the card that shows up in the chat when it happens:</p>

            {/* Auto top-up card, mirroring AutoWallet's own UI */}
            <div className="font-sans rounded-xl border border-[#c8e64a]/40 bg-[#c8e64a]/5 p-3.5 mb-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="rounded bg-[#c8e64a]/20 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#c8e64a]">Auto top-up</span>
                <span className="font-mono text-[14px] font-medium text-[#4ade80]">+$5.00</span>
              </div>
              <p className="text-[12.5px] text-[#9a9a95] mb-2.5">Wallet ran low mid-task, so the agent sold part of its portfolio to keep going.</p>
              <ol className="text-[12.5px] space-y-1">
                <li className="flex items-center justify-between gap-2">
                  <span className="text-[#ece9e2]/90">✓ Sold 0.023041 dNVDA @ $217.00</span>
                  <span className="font-mono text-[#c96442]">0xf2c6295c71d7… ↗</span>
                </li>
              </ol>
            </div>

            <p className="mb-3">Here's the mechanism. Before <span className="italic">every</span> charge, the router asks AutoTopUp whether paying this amount would drop the balance under the threshold ($1.00). If it would, it computes the shortfall and tops up by the larger of the standard amount ($5.00) or that shortfall — so one top-up always covers the call that triggered it.</p>
            <p className="mb-3"><span className="font-semibold">Step one is the portfolio.</span> With "Fund spending from portfolio" on, the agent scans its positions at live Chainlink prices, picks the <span className="font-semibold">largest position that can cover the need</span>, and sells the <span className="font-semibold">smallest number of shares</span> that raises the amount (rounded up). The DemoExchange burns the shares and pays out tUSDG, the ledger is credited, and the original search goes through. That's the <span className={mono}>0.023041 dNVDA @ $217.00</span> line above — about $5.00 of NVIDIA, no more.</p>
            <p className="mb-3"><span className="font-semibold">Step two is the treasury, only if the portfolio can't cover it.</span> Buy the stablecoin on Robinhood via the Crypto Trading API (Ed25519-signed requests), then send USDG from the treasury wallet to the agent wallet on Robinhood Chain. The ledger is credited only after <span className="italic">both</span> steps succeed. Robinhood's API has no withdrawal endpoint, which is exactly why the treasury wallet exists.</p>
            <p>Guardrails on all of it: a rolling 24-hour cap on top-ups (read from the ledger, so it survives restarts) and a lock so two concurrent charges can't trigger a double top-up.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              so it's aware of its own balance?
            </div>
          </div>

          {/* Assistant — self-awareness / profitability */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">At two levels, and that split is the design.</span></p>
            <p className="mb-3"><span className="font-semibold">Claude decides what's worth doing.</span> The system prompt tells it every search costs money and that it's charged up front, so it reasons about cost like a budget: one well-formed query instead of five narrow ones, at most three paid searches per request, answer from knowledge when the question doesn't need fresh data. It can call <span className={mono}>get_wallet_balance</span> and <span className={mono}>get_portfolio</span> at any point and factor the numbers into what it proposes.</p>
            <p className="mb-3"><span className="font-semibold">Code decides how to stay solvent.</span> Liquidity is handled deterministically by the router, not by the model — self-funding is treated as "liquidity, not a trading decision," so it isn't subject to the per-trade caps, though it still respects the kill switch. That means the agent can't talk itself into a bad sell to cover a bill; the sell is always the minimum slice of the biggest position.</p>
            <p>Put together, the agent keeps its capital working in positions instead of sitting idle as cash, pays as little as possible for each tool call, and liquidates only what it needs, when it needs it. Research drives the buys, the rules engine and your approval bound them, and the wallet never stalls a task. It's an agent that's financially self-sufficient inside limits you set.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              can other agents use it?
            </div>
          </div>

          {/* Assistant — x402 / MCP */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Yes — the search is also sold as a paywalled API.</span> Hit <span className={mono}>POST /search</span> without paying and you get a <span className={mono}>402</span> listing the accepted payment schemes, in the shape of x402. Retry with a scoped payment token (a capped allowance issued by the server) or with the hash of a USDG transfer to the merchant, which is verified on-chain and single-use.</p>
            <p>There's a manifest at <span className={mono}>/merchant/manifest</span> describing pricing, and an MCP server that exposes <span className={mono}>search_web</span> and <span className={mono}>wallet_status</span> — so Claude Code or Claude Desktop can plug in and run the 402 → token → paid-retry flow as a tool.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              stack?
            </div>
          </div>

          {/* Assistant — stack */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">Python + FastAPI</span> backend with Claude's tool-use loop via the Anthropic SDK. <span className="font-semibold">React + Vite</span> front end. <span className="font-semibold">Solidity</span> contracts (tUSDG, DemoStockToken, DemoExchange) on Robinhood Chain via web3. <span className="font-semibold">Stripe</span>, <span className="font-semibold">Circle Programmable Wallets</span>, and the <span className="font-semibold">Robinhood Crypto Trading API</span> as rails. Chainlink for prices, Postgres for state, Vercel for hosting, and a pytest suite covering the ledger, router, top-up, trading rules, and the x402 flow.</p>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5">
              <span className="text-[15px] text-[#6a6a66]">Ask about AutoWallet</span>
            </div>
          </div>
          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeProjectAutoWalletView({ onNavigate }: { onNavigate: (v: string) => void }) {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1080px] mx-auto px-4 md:px-8 pt-8 pb-20">
          {/* Back link */}
          <button
            onClick={() => onNavigate('projects')}
            className="flex items-center gap-1.5 mb-6 text-[13px] text-[#9a9a95] hover:text-[#cfcfca] transition-colors"
          >
            <ArrowLeft size={15} />
            <span>All projects</span>
          </button>

          {/* Title row */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="font-lora text-[30px] text-[#ece9e2] mb-1">AutoWallet</h1>
              <p className="text-[14px] text-[#9a9a95]">An AI trading agent that pays for its own tooling with crypto infra</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0 text-[#9a9a95]">
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Star size={18} /></button>
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><MoreHorizontal size={18} /></button>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Left: composer + chats */}
            <div className="flex-1 min-w-0">
              {/* Composer */}
              <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl mb-6">
                <div className="px-4 pt-4 pb-2">
                  <span className="text-[15px] text-[#6a6a66]">Learn More!</span>
                </div>
                <div className="flex items-center justify-end px-3 pb-3">
                  <ModelSelector openUp={false} alignRight />
                </div>
              </div>

              {/* Chat list */}
              <div>
                <button
                  onClick={() => onNavigate('autowallet')}
                  className="flex items-center justify-between w-full px-3 py-3.5 text-left border-b border-[#262624] hover:bg-[#222220] transition-colors"
                >
                  <span className="text-[14px] text-[#d4d2cc]">What's AutoWallet?</span>
                  <span className="text-[13px] text-[#6a6a66] flex-shrink-0 ml-4">Last message just now</span>
                </button>
              </div>
            </div>

            {/* Right: unified panel */}
            <div className="lg:w-[400px] flex-shrink-0">
              <div className="rounded-2xl bg-[#202020] border border-[#2d2d2a] overflow-hidden">
                {/* Instructions */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Instructions</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#6a6a66] mb-2">Claude pays per search, routes each payment to the cheapest rail, and refills its own wallet when it runs low. Play money on Robinhood Chain testnet, real prices from Chainlink.</p>
                  <ul className="text-[13px] leading-relaxed text-[#6a6a66] list-disc pl-4 space-y-1">
                    <li>Dual-rail micropayments: Robinhood Chain USDG, Circle USDC</li>
                    <li>Stripe for anything $0.50 and up</li>
                    <li>Agentic trading with a rules engine and human approval</li>
                    <li>Self-funding: sells its own portfolio before tapping the treasury</li>
                    <li>x402-style paywall and MCP server for other agents</li>
                  </ul>
                </div>

                <div className="h-px bg-[#2d2d2a]" />

                {/* Files */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Files</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <AutoWalletFilesCarousel />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function BasisFilesCarousel() {
  const items = [
    { key: 'home', href: 'https://basis-web-iota.vercel.app/', src: '/basis-home.png' },
    { key: 'trading', href: 'https://basis-web-iota.vercel.app/', src: '/basis-trading.png' },
    { key: 'markets', href: 'https://basis-web-iota.vercel.app/', src: '/basis-markets.png' },
    { key: 'system', href: 'https://basis-web-iota.vercel.app/', src: '/basis-system.png' },
  ]
  const [idx, setIdx] = useState(0)
  const prev = () => setIdx(i => (i - 1 + items.length) % items.length)
  const next = () => setIdx(i => (i + 1) % items.length)

  // Peek carousel: active slide centered, neighbors peeking on both sides.
  const SLIDE = 84 // % width of each slide
  const offset = 50 - SLIDE / 2 - idx * SLIDE // center the active slide

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${offset}%)` }}
        >
          {items.map((item, i) => {
            const isActive = i === idx
            return (
              <a
                key={item.key}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => { if (!isActive) { e.preventDefault(); setIdx(i) } }}
                style={{ flex: `0 0 ${SLIDE}%` }}
                className={`group block px-1.5 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-[#0b0b0b] border border-[#2d2d2a]">
                  <img src={item.src} alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                </div>
              </a>
            )
          })}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
      >
        <ChevronLeft size={16} />
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
      >
        <ChevronRight size={16} />
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-2.5">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-4 bg-[#cfcfca]' : 'w-1.5 bg-[#4a4a44] hover:bg-[#6a6a66]'}`}
          />
        ))}
      </div>
    </div>
  )
}

function ClaudeChatViewBasis() {
  const link = 'text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]'
  const mono = 'font-mono text-[13px] md:text-[14px] text-[#d4d2cc] bg-[#2a2a28] px-1.5 py-0.5 rounded'
  const row = 'flex items-baseline justify-between gap-4 py-1'
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">What's Basis?</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              what's{' '}
              <a href="https://basis-web-iota.vercel.app/" target="_blank" rel="noopener noreferrer" className={link}>Basis</a>?
            </div>
          </div>

          {/* Assistant — overview */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Basis is a research and paper-trading terminal for prediction markets.</span> It connects to Kalshi, pulls a couple hundred live markets with their full order books, and then does the thing a trader would do by hand with a calculator: works out whether a position is actually worth more than it costs once you've walked the book, paid the fees, and rounded to the cent. When something clears, it shows up as an opportunity. When nothing does, it says so, instead of inventing a signal.</p>
            <p className="mb-3">Everything defaults to <span className="font-semibold">Paper</span>. Quotes are real, fills are simulated against the real depth, and the ledger is yours alone. There is a Demo mode with synthetic markets that is always labeled as synthetic, and a Live gateway that is switched off until you deliberately configure it. No strategy ever submits an order on its own; the scanner finds, a human confirms.</p>
            <p>Six pages: Portfolio, Opportunities, Markets, Trading, Performance, and System. A Next.js front end over a FastAPI quant and execution service, with a Postgres ledger and Redis for status. Live at{' '}
              <a href="https://basis-web-iota.vercel.app/" target="_blank" rel="noopener noreferrer" className={link}>basis-web-iota.vercel.app</a>.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              what is it actually looking for?
            </div>
          </div>

          {/* Assistant — strategies */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Three families of opportunity, and it's honest about which ones are guaranteed.</span></p>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li><span className="font-semibold">Binary complement.</span> YES and NO of the same contract pay $1 together at settlement. If you can buy both sides for less than $1 after fees, that's a locked profit. The trap most people fall into is adding the two displayed bids; the real ask for YES is <span className={mono}>1 − NO bid</span>, so Basis computes it that way. Real exchange books almost never stay crossed, so the demo mode plants crossed books on purpose to exercise the detector.</li>
              <li><span className="font-semibold">Multi-outcome and related markets.</span> "Candidate A wins" and "Candidate B wins" might cover every settlement state between them; "Fed cuts in March" might strictly imply "Fed cuts by June." Those relationships are never guessed from titles or correlations. A human registers each one with an exhaustive payoff matrix, the rules-text hashes of every leg, and written evidence. If a market's rules change, the hash changes and the relationship is suspended.</li>
              <li><span className="font-semibold">Statistical.</span> An exponentially weighted fair-value estimate from the market's own recent prices, optionally blended with peers. These are labeled <span className="font-semibold">research</span>, carry dispersion rather than a confidence percentage, and are never allowed into the hedge workflow.</li>
            </ul>
            <p>The one-line summary in the README is the design rule for the whole thing: <span className="italic">the platform does not invent real arbitrage when none exists.</span></p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              how does it know a trade is real after fees?
            </div>
          </div>

          {/* Assistant — pricing */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Exact arithmetic, no floats.</span> Every price inside the engine is a Python <span className={mono}>Decimal</span> in dollars. To price q contracts it walks the asks from cheapest up, fills what each level has, and sums <span className={mono}>price × filled</span>. VWAP is cost over filled quantity; slippage is how much worse that is than filling everything at the best ask. If the book runs out before q, the quote is incomplete and nothing downstream will touch it.</p>
            <p className="mb-3">Fees use Kalshi's quadratic taker model, <span className={mono}>rate × q × p × (1 − p)</span>, at a default 7% rate. The model fee is rounded up to six decimals, then the whole debit is rounded <span className="font-semibold">up</span> to the account's balance grid on buys and <span className="font-semibold">down</span> on sells, with no assumed rebates. That's deliberately pessimistic: it would rather miss a marginal trade than show you one that isn't there.</p>
            <p className="mb-3">Here's the complement case on a demo book, 100 contracts:</p>
            <div className="rounded-xl bg-[#202020] border border-[#2d2d2a] px-4 py-3 mb-3 font-mono text-[12.5px] md:text-[13px] text-[#d4d2cc]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#9a9a95]">Binary complement · 100 contracts</span>
                <span className="px-2 py-0.5 rounded-full bg-[#00c805]/15 text-[#00c805] text-[11px]">executable</span>
              </div>
              <div className={row}><span>YES ask 45¢ × 100</span><span>$45.00</span></div>
              <div className={row}><span>NO ask 51¢ × 100</span><span>$51.00</span></div>
              <div className={row}><span className="text-[#9a9a95]">fees, rounded up to the cent</span><span className="text-[#9a9a95]">$3.49</span></div>
              <div className="h-px bg-[#2d2d2a] my-1.5" />
              <div className={row}><span>payout at settlement</span><span>$100.00</span></div>
              <div className={row}><span className="text-[#00c805]">net profit</span><span className="text-[#00c805]">$0.51 · 0.51¢ / contract</span></div>
            </div>
            <p className="mb-3">Four cents of "free money" on the screen becomes half a cent a contract once fees are in, which just clears the default minimum edge of 0.5¢. That gap is the whole reason the engine exists.</p>
            <p>Sizing is a whole-contract search: it evaluates every quantity from 1 up to the available depth (capped at 500 per pass), keeps the ones with positive net profit, and picks the one with the most dollars, not the best percentage. For the multi-leg relationships it first solves a small linear program, <span className={mono}>min cᵀx subject to Ax ≥ 1</span>, with SciPy's HiGHS solver to get hedge ratios, then rebuilds integer quantities and re-checks every declared settlement state against real depth and fees. The LP proposes; the depth check decides.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              what happens when I hit buy?
            </div>
          </div>

          {/* Assistant — paper engine */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">A paper order is an immediate-or-cancel ticket run through the same gauntlet a real one would face.</span> The ticket is validated against the current book and the risk limits, then it waits a simulated 300ms of latency, then it's validated <span className="italic">again</span>, because the book may have moved while it waited. If the quote is stale or the depth is gone, the fill shrinks or cancels, and you see a partial-fill status rather than a pretend success.</p>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li><span className="font-semibold">One lock, one transaction.</span> Fills are serialized under an asyncio lock, and the order outcome, the fill, the position, and a cash-and-equity checkpoint are written to the database together. If that write fails, cash, positions, and consumed depth are rolled back in memory and execution halts.</li>
              <li><span className="font-semibold">Depth is consumed.</span> A paper fill eats the levels it used, so you can't buy the same 61 contracts at 7¢ five times in a row. The next real snapshot from Kalshi represents replenished liquidity.</li>
              <li><span className="font-semibold">Real P&L accounting.</span> Sells require an existing position, walk the bids, and realize profit against average acquisition basis, fees on both legs included. Partial exits allocate basis proportionally. You cannot open a short.</li>
              <li><span className="font-semibold">Idempotent IDs.</span> Every order has a unique client ID at the database level; replaying an ID with different content is rejected.</li>
            </ul>
            <p>Hedge baskets, the multi-leg trades from the scanner, add one more rule: legs execute <span className="font-semibold">sequentially</span>, with child IDs derived deterministically from the basket ID, and the sequence <span className="font-semibold">stops</span> on any partial or failed leg. Whatever got filled stays visible as residual exposure. It never auto-unwinds, because the unwind is a trade too, and a trade you didn't ask for is the thing this whole system is built to avoid.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              can it trade with real money?
            </div>
          </div>

          {/* Assistant — live */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Yes, but it makes you earn it.</span> The live gateway is a single-leg, buy-only path that is disabled by default. Turning it on means setting <span className={mono}>ENABLE_LIVE_TRADING=true</span> on the server, an operator token, and a Kalshi key ID plus private key, which stay on the backend; requests are signed with RSA-PSS or Ed25519 and the key is never copied into the browser or returned by the API.</p>
            <p className="mb-3">Then, per market, you have to record a <span className="font-semibold">fee review</span>: the current rules hash, the quadratic rate that actually applies to that series, a link to the evidence, and an expiry no more than seven days out. Kalshi has product-specific exceptions, so the general 7% is never assumed for a live order. Unknown or expired reviews block the preview.</p>
            <p className="mb-3">The preview itself refreshes your real balances, positions, and resting orders, reserves the full limit notional plus worst-case fees and rounding, and hands you a phrase like <span className={mono}>BUY 10 YES KXTICKER LIVE</span>. You type it exactly, within ten seconds. Change any field, or the mode, and the preview is void.</p>
            <p>The part I care most about is what happens <span className="italic">after</span> send. A durable pending intent is written before the exchange call. The write is attempted <span className="font-semibold">once</span>. A timeout, a malformed acknowledgement, a 409, or a 5xx means <span className="font-semibold">unknown</span>, not "rejected" and not "filled", and the kill switch engages until reconciliation matches the order by client ID against the exchange. Ambiguous writes are never retried, because the retry is how you end up with two positions. No live orders were placed during development; the gateway is covered by mocked tests only, and the docs say so.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              what stops it from blowing up?
            </div>
          </div>

          {/* Assistant — risk */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">A small risk model that every path has to pass through, checked before latency and again after.</span></p>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li><span className="font-semibold">Per-trade capital</span> of $1,000 and <span className="font-semibold">event exposure</span> of $5,000 by default, where exposure is everything you already hold across markets in the same event plus what this trade would add.</li>
              <li><span className="font-semibold">Minimum net edge</span> of 0.5¢ per contract for hedge baskets. Directional tickets don't get an edge check because a directional bet has no guaranteed edge to check; they still get everything else.</li>
              <li><span className="font-semibold">Stale quotes are rejected.</span> A book that hasn't updated in 30 seconds cannot be executed, full stop.</li>
              <li><span className="font-semibold">Kill switch.</span> The emergency stop takes effect immediately without waiting for the execution lock, rejects every new ticket including exits, and there's a final pre-send gate that re-checks it after request pacing.</li>
            </ul>
            <p>Demo, Paper, and Live each get their own ledger, risk settings, and equity history. Switching modes clears the active books and bumps a generation counter, so any paper request that was mid-flight when you switched is invalidated instead of landing in the wrong ledger.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              where does the data come from?
            </div>
          </div>

          {/* Assistant — data */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Kalshi's official API, through a small adapter that treats the exchange as the source of truth.</span> Market discovery uses the public REST endpoints with cursor pagination and the fixed-point order books, which need no credentials, so the hosted demo you're looking at is polling real markets with real depth. With credentials, it switches to the authenticated WebSocket: a snapshot per subscription, then additive deltas, each checked against a sequence number. A gap invalidates the book and triggers a resubscribe; reconnects back off exponentially; polling never overwrites a book that a live socket owns.</p>
            <p>The browser doesn't talk to Kalshi at all. FastAPI pushes a full state snapshot over its own WebSocket every two seconds, and the status dot distinguishes "connected to Basis" from "Basis is connected to Kalshi", because the first is not proof of the second. The System page is where you go to check which one you have.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              are the performance numbers real?
            </div>
          </div>

          {/* Assistant — performance honesty */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">They're real simulations of your own fills, and nothing else.</span> There's no seeded equity curve and no backtest. Equity is cash plus positions marked to the best bid; a position with no bid keeps its cost and is counted separately as unpriced. Win rate stays blank until you've actually closed something. Sharpe stays blank until there are 20 daily returns, computed from UTC day-end snapshots with a zero risk-free rate.</p>
            <p>Capture rate is the share of distinct eligible opportunity IDs that a paper hedge actually completed, which is a fair measure of the execution path and deliberately not an estimate of every fleeting opportunity the exchange ever showed. The README's own words: this is a substantial working research release, not an exchange-certified trading system. I'd rather the dashboard show a dash than a number I can't defend.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              why build it this way?
            </div>
          </div>

          {/* Assistant — design */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Because the interesting problem in prediction markets isn't finding mispricings, it's not fooling yourself about them.</span> Fees, rounding, thin depth, and rules text that doesn't quite say what the title does will eat most apparent edge. So the design choices follow from that:</p>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li><span className="font-semibold">Pessimistic by default.</span> Round against yourself, assume no rebates, require every leg to fill completely, and demand a strictly positive payoff in every declared state.</li>
              <li><span className="font-semibold">Humans own the semantics.</span> The engine can prove a portfolio covers a payoff matrix. It cannot prove the matrix is exhaustive. That stays a reviewed, signed-off research step, recorded as settlement risk.</li>
              <li><span className="font-semibold">Unknown is a real state.</span> Across the paper engine, the baskets, and the live gateway, the system would rather halt and reconcile than guess.</li>
              <li><span className="font-semibold">Plain interface.</span> A centered page, one green accent, a big portfolio number, thin separators, and detail on demand: five scanner columns by default, calculation proof and hedge tickets behind an expand. Same visual language as my Partner SLA Desk, on purpose.</li>
            </ul>
            <p>The honest version of this product shows "no positive-edge signals right now" most of the time. That's the correct answer most of the time.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              stack?
            </div>
          </div>

          {/* Assistant — stack */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">Python 3.12 + FastAPI</span> for the API, the Kalshi adapter, pricing, execution, risk, and analytics, with <span className="font-semibold">NumPy and SciPy</span> for the LP and the fair-value model, <span className="font-semibold">SQLAlchemy + Alembic</span> over <span className="font-semibold">Postgres 17</span> (SQLite for a zero-setup local run), and <span className="font-semibold">Redis 7</span> for status summaries. <span className="font-semibold">Next.js + TypeScript</span> for the terminal with TanStack tables, Recharts and Lightweight Charts, Zustand state, Tailwind, and a shadcn-style Radix button. A shared OpenAPI contract is exported from the backend so the front end's types can't drift. 51 pytest tests cover the quant math, the adapter, paper and live execution, and the baskets, with every authenticated exchange write mocked; Playwright drives the browser through navigation, filters, previews, fills, and the kill switch. Docker Compose brings up the whole thing; the web half is on Vercel.</p>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5">
              <span className="text-[15px] text-[#6a6a66]">Ask about Basis</span>
            </div>
          </div>
          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function BlackBoxPreview() {
  return (
    <a href="https://agent-blackbox-one.vercel.app/" target="_blank" rel="noopener noreferrer" className="group block">
      <div className="aspect-video rounded-xl overflow-hidden bg-[#0b0b0b] border border-[#2d2d2a]">
        <img src="/agent-blackbox.svg" alt="Agent Black Box: record agent actions, evaluate policy, and verify the event ledger" className="w-full h-full object-cover" />
      </div>
      <span className="flex items-center justify-between mt-2 text-[12px] text-[#9a9a95] group-hover:text-[#cfcfca]">
        <span>Open live demo</span><span aria-hidden="true">↗</span>
      </span>
    </a>
  )
}

function ClaudeChatViewBlackBox() {
  const link = 'text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]'
  const exchanges = [
    {
      question: "what's Agent Black Box?",
      answer: <>
        <p className="mb-3"><span className="font-semibold">A flight recorder for autonomous AI agents.</span> An agent can request a tool, attempt a payment, hit a policy limit, or fail halfway through a task. Agent Black Box records those steps so you can reconstruct what happened, see whether the action was authorized, and check whether the recorded evidence has changed.</p>
        <p>A Python SDK sends instrumented activity to a recording API. The dashboard turns those events into live execution graphs, an event inspector, a linked ledger, and an incident timeline. Try it at <a href="https://agent-blackbox-one.vercel.app/" target="_blank" rel="noopener noreferrer" className={link}>agent-blackbox-one.vercel.app</a>.</p>
      </>,
    },
    {
      question: 'how does it work?',
      answer: <>
        <p className="mb-3">Run a simulated payment agent in the Playground and follow its execution as events arrive. Select a graph node to inspect its inputs, outcome, and policy decision. In <span className="font-semibold">Observe</span> mode, violations are recorded; in <span className="font-semibold">Enforce</span> mode, unauthorized actions are blocked before the instrumented tool runs. Incidents link back to the execution, and replay walks through the recorded history without repeating the action.</p>
        <p>Each event is linked to the previous one with a SHA-256 hash. Signed Ed25519 checkpoints can be retained separately and checked against exported audit records. The tamper demo changes a copy of the evidence to show verification failing while the original ledger stays intact.</p>
      </>,
    },
    {
      question: 'what does it prove?',
      answer: <>
        <p>It makes recorded actions traceable, authorization decisions reviewable, and later changes to evidence detectable. It cannot prove that an agent recorded everything or told the truth. The payment agents are deterministic simulations: no banking integration, real payments, or paid AI key required.</p>
      </>,
    },
    {
      question: 'stack?',
      answer: <>
        <p><span className="font-semibold">Python + FastAPI</span> for the SDK, event ingestion, policy engine, and ledger; <span className="font-semibold">SQLAlchemy + PostgreSQL</span> for persistence, with SQLite for local setup. <span className="font-semibold">Next.js + TypeScript</span> power the console, with React Flow execution graphs, Recharts, Tailwind, and Server-Sent Events for live updates. SHA-256 links the records; Ed25519 signs the checkpoints.</p>
      </>,
    },
  ]
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">What's Agent Black Box?</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {exchanges.map(({ question, answer }) => (
            <div key={question}>
              <div className="flex justify-end mb-6">
                <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">{question}</div>
              </div>
              <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">{answer}</div>
            </div>
          ))}
          <div className="mt-4"><ClaudeAsterisk size={36} color="#c96442" /></div>
        </div>
      </div>
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5"><span className="text-[15px] text-[#6a6a66]">Ask about Agent Black Box</span></div>
          </div>
          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeProjectBlackBoxView({ onNavigate }: { onNavigate: (v: string) => void }) {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1080px] mx-auto px-4 md:px-8 pt-8 pb-20">
          {/* Back link */}
          <button
            onClick={() => onNavigate('projects')}
            className="flex items-center gap-1.5 mb-6 text-[13px] text-[#9a9a95] hover:text-[#cfcfca] transition-colors"
          >
            <ArrowLeft size={15} />
            <span>All projects</span>
          </button>

          {/* Title row */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="font-lora text-[30px] text-[#ece9e2] mb-1">Agent Black Box</h1>
              <p className="text-[14px] text-[#9a9a95]">A flight recorder for autonomous AI agents</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0 text-[#9a9a95]">
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Star size={18} /></button>
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><MoreHorizontal size={18} /></button>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Left: composer + chats */}
            <div className="flex-1 min-w-0">
              {/* Composer */}
              <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl mb-6">
                <div className="px-4 pt-4 pb-2">
                  <span className="text-[15px] text-[#6a6a66]">Learn More!</span>
                </div>
                <div className="flex items-center justify-end px-3 pb-3">
                  <ModelSelector openUp={false} alignRight />
                </div>
              </div>

              {/* Chat list */}
              <div>
                <button
                  onClick={() => onNavigate('blackbox')}
                  className="flex items-center justify-between w-full px-3 py-3.5 text-left border-b border-[#262624] hover:bg-[#222220] transition-colors"
                >
                  <span className="text-[14px] text-[#d4d2cc]">What's Agent Black Box?</span>
                  <span className="text-[13px] text-[#6a6a66] flex-shrink-0 ml-4">Last message just now</span>
                </button>
              </div>
            </div>

            {/* Right: unified panel */}
            <div className="lg:w-[400px] flex-shrink-0">
              <div className="rounded-2xl bg-[#202020] border border-[#2d2d2a] overflow-hidden">
                {/* Instructions */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Instructions</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#6a6a66] mb-2">Records what an AI agent did, checks whether it was authorized, and makes the evidence inspectable. A Python SDK and recording API feed a live investigation console.</p>
                  <ul className="text-[13px] leading-relaxed text-[#6a6a66] list-disc pl-4 space-y-1">
                    <li>Live execution graphs with recorded inputs and outcomes</li>
                    <li>Observe or enforce tool permissions and payment limits</li>
                    <li>SHA-256 event chain with signed Ed25519 checkpoints</li>
                    <li>Incident investigation, historical replay and audit exports</li>
                    <li>Simulated payments; no real money moves</li>
                  </ul>
                </div>

                <div className="h-px bg-[#2d2d2a]" />

                {/* Files */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Files</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <BlackBoxPreview />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function ClaudeProjectBasisView({ onNavigate }: { onNavigate: (v: string) => void }) {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1080px] mx-auto px-4 md:px-8 pt-8 pb-20">
          {/* Back link */}
          <button
            onClick={() => onNavigate('projects')}
            className="flex items-center gap-1.5 mb-6 text-[13px] text-[#9a9a95] hover:text-[#cfcfca] transition-colors"
          >
            <ArrowLeft size={15} />
            <span>All projects</span>
          </button>

          {/* Title row */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="font-lora text-[30px] text-[#ece9e2] mb-1">Basis</h1>
              <p className="text-[14px] text-[#9a9a95]">Prediction-market research terminal</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0 text-[#9a9a95]">
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Star size={18} /></button>
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><MoreHorizontal size={18} /></button>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Left: composer + chats */}
            <div className="flex-1 min-w-0">
              {/* Composer */}
              <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl mb-6">
                <div className="px-4 pt-4 pb-2">
                  <span className="text-[15px] text-[#6a6a66]">Learn More!</span>
                </div>
                <div className="flex items-center justify-end px-3 pb-3">
                  <ModelSelector openUp={false} alignRight />
                </div>
              </div>

              {/* Chat list */}
              <div>
                <button
                  onClick={() => onNavigate('basis')}
                  className="flex items-center justify-between w-full px-3 py-3.5 text-left border-b border-[#262624] hover:bg-[#222220] transition-colors"
                >
                  <span className="text-[14px] text-[#d4d2cc]">What's Basis?</span>
                  <span className="text-[13px] text-[#6a6a66] flex-shrink-0 ml-4">Last message just now</span>
                </button>
              </div>
            </div>

            {/* Right: unified panel */}
            <div className="lg:w-[400px] flex-shrink-0">
              <div className="rounded-2xl bg-[#202020] border border-[#2d2d2a] overflow-hidden">
                {/* Instructions */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Instructions</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#6a6a66] mb-2">Scans live Kalshi order books for positions worth more than they cost after fees, then paper-trades them against real depth. Paper by default, demo always labeled, live only on explicit confirmation. Never invents an edge.</p>
                  <ul className="text-[13px] leading-relaxed text-[#6a6a66] list-disc pl-4 space-y-1">
                    <li>Exact Decimal pricing: walk the book, quadratic fees rounded against you</li>
                    <li>Reviewed payoff matrices + LP hedge ratios, re-checked against depth</li>
                    <li>Paper IOC engine: lock, latency, revalidate, one atomic ledger write</li>
                    <li>Live gateway off by default; typed phrase, one attempt, unknown = stop</li>
                    <li>Separate Demo / Paper / Live ledgers, stale quotes rejected at 30s</li>
                  </ul>
                </div>

                <div className="h-px bg-[#2d2d2a]" />

                {/* Files */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Files</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <BasisFilesCarousel />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function SlaDeskFilesCarousel() {
  const items = [
    { href: 'https://partner-sla-desk-web.vercel.app/', src: '/sladesk-desk.png' },
    { href: 'https://partner-sla-desk-web.vercel.app/?agreement=alchemy', src: '/sladesk-drawer.png' },
  ]
  const [idx, setIdx] = useState(0)
  const prev = () => setIdx(i => (i - 1 + items.length) % items.length)
  const next = () => setIdx(i => (i + 1) % items.length)

  // Peek carousel: active slide centered, neighbors peeking on both sides.
  const SLIDE = 84 // % width of each slide
  const offset = 50 - SLIDE / 2 - idx * SLIDE // center the active slide

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${offset}%)` }}
        >
          {items.map((item, i) => {
            const isActive = i === idx
            return (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => { if (!isActive) { e.preventDefault(); setIdx(i) } }}
                style={{ flex: `0 0 ${SLIDE}%` }}
                className={`group block px-1.5 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-white border border-[#2d2d2a]">
                  <img src={item.src} alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                </div>
              </a>
            )
          })}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
      >
        <ChevronLeft size={16} />
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
      >
        <ChevronRight size={16} />
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-2.5">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-4 bg-[#cfcfca]' : 'w-1.5 bg-[#4a4a44] hover:bg-[#6a6a66]'}`}
          />
        ))}
      </div>
    </div>
  )
}

function ClaudeChatViewSlaDesk() {
  const link = 'text-[#c96442] underline decoration-[#c96442]/40 underline-offset-2 hover:decoration-[#c96442]'
  const mono = 'font-mono text-[13px] md:text-[14px] text-[#d4d2cc] bg-[#2a2a28] px-1.5 py-0.5 rounded'
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-1.5 px-4 md:px-6 py-3 flex-shrink-0">
        <span className="text-[15px] text-[#cfcfca]">What's Partner SLA Desk?</span>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-4 md:px-6 pt-4 pb-40">
          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              what's{' '}
              <a href="https://partner-sla-desk-web.vercel.app/" target="_blank" rel="noopener noreferrer" className={link}>Partner SLA Desk</a>?
            </div>
          </div>

          {/* Assistant — overview */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Partner SLA Desk is an SLA contract manager for a crypto partnerships team.</span> Every partner agreement comes with obligations on both sides — audits to deliver, uptime to hit, reports due by the 5th, notice windows that quietly close — and in most companies all of that lives in someone's spreadsheet and someone's memory. The desk replaces the chasing: a daily sweep notices what's late or missed, nudges the right side, escalates on a fixed ladder, and writes everything down. A one-page UI shows what needs a hand today.</p>
            <p className="mb-3">I built it around the eight launch partners of Robinhood Chain — Alchemy, Uniswap, Bitget Wallet, BitGo, Morpho, Chainlink, Paxos (USDG), and Phantom — each with a tier, an owner, a term, a notice period, service-level metrics, and open commitments. The partners are real; every date, term, and dollar figure is a placeholder I invented for the demo.</p>
            <p>It's a FastAPI backend over Postgres, a Next.js front end, a scheduled job, and Claude for the writing. Live at{' '}
              <a href="https://partner-sla-desk-web.vercel.app/" target="_blank" rel="noopener noreferrer" className={link}>partner-sla-desk-web.vercel.app</a>, with the API docs at{' '}
              <a href="https://partner-sla-desk-api.vercel.app/docs" target="_blank" rel="noopener noreferrer" className={link}>partner-sla-desk-api.vercel.app/docs</a>.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              what does the desk actually show?
            </div>
          </div>

          {/* Assistant — the UI */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Four things, on one page.</span> A <span className="font-semibold">summary</span> of how many agreements need action, need watching, or are on track. A <span className="font-semibold">renewal timeline</span> — twelve months of bars with each partner's term end and the hatched notice window before it, with a line for today. The <span className="font-semibold">"Needs a hand" queue</span>, which ranks the top twelve items across every partner: an RPC uptime miss, an undelivered audit, a report that's twelve days late. And the <span className="font-semibold">agreement book</span>, every partner with its health, open commitments, and a bar for how many service levels it's meeting.</p>
            <p className="mb-3">Click any partner and a <span className="font-semibold">drawer</span> opens: key terms, service levels with met or missed against target, commitments you can tick off, the three-step follow-up ladder with the current rung highlighted, the check-in email button, and the activity log.</p>
            <p>The UI computes nothing. Health, priority, and queue membership are all calculated server-side from the rows, so the page and the sweep can never disagree about what's true.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              how does it decide what's urgent?
            </div>
          </div>

          {/* Assistant — rules */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">A small rules engine — pure functions over rows, no I/O, no clock, fully unit-tested.</span></p>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li><span className="font-semibold">Obligation state</span> comes from <span className={mono}>due_date − today</span>: overdue if negative, due soon within 7 days, otherwise upcoming.</li>
              <li><span className="font-semibold">Metric state</span> is met or missed against its target — 99.91% uptime against a floor of 99.95% is a miss; 238ms p95 latency under a 250ms ceiling is met.</li>
              <li><span className="font-semibold">Agreement health</span> is breached if any metric is missed or any obligation is overdue, at risk if anything is due soon or the notice window closes within 14 days, otherwise healthy.</li>
              <li><span className="font-semibold">Priority score</span> for the queue is <span className={mono}>severity × tierWeight ÷ (max(days, −10) + 11) × 100</span>, with tier-1 partners weighted 1.5×. A missed metric scores a flat 400 × tierWeight so it always floats to the top; a closing notice window scores 150 × tierWeight ÷ (days + 1), so it gets louder as the deadline nears.</li>
            </ul>
            <p>The trick with <span className={mono}>max(days, −10)</span> is that something 30 days overdue doesn't outrank something 10 days overdue forever — past a point, overdue is overdue, and severity and tier decide.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              and the daily sweep?
            </div>
          </div>

          {/* Assistant — sweep */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">The sweep is the whole product; the UI is just a window onto it.</span> Every weekday at 8am Eastern a GitHub Actions cron calls <span className={mono}>POST /sweep</span> with a bearer token. The "Run daily sweep" button on the desk calls the exact same function — so what you see in the demo is what runs unattended in production.</p>
            <p className="mb-3">One run loads every agreement with its open obligations and current metrics, evaluates the rules, and applies every action in a single transaction:</p>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li><span className="font-semibold">Escalates</span> overdue items one rung up the ladder — <span className="font-semibold">reminded</span> from three days before due through four days late, <span className="font-semibold">written notice</span> at five days late citing the contract clause, <span className="font-semibold">exec sponsor</span> at fourteen. One rung per run, never skipping, so a partner always gets the reminder before the notice.</li>
              <li><span className="font-semibold">Opens a service-credit claim</span> when a metric with a credit attached is missed — a partner obligation due in ten days, created once, not again tomorrow.</li>
              <li><span className="font-semibold">Opens a renewal decision</span> when a notice window closes within 30 days — an internal task due seven days before the window shuts, so nobody discovers an auto-renew after it has locked.</li>
              <li><span className="font-semibold">Writes an event</span> for every action into an append-only log, which is what the drawer's activity list and the Slack digest both read from.</li>
            </ul>
            <p>Then it posts one Block Kit digest to Slack — breaches, escalations, tasks created — and returns the totals. It's <span className="font-semibold">idempotent</span>: run it twice on the same day and the second run creates nothing. That property has its own tests, including the ladder boundaries at exactly 4, 5, 13, and 14 days.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              where does Claude come in?
            </div>
          </div>

          {/* Assistant — drafts */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">The check-in email.</span> Open a partner, hit "Write draft," and the API assembles only the live rows that matter — missed metrics, overdue partner items, anything due in the next two weeks on either side, the notice window if it's within 90 days — and sends them to Claude as JSON with a short brief: lead with what's missed or late, then what the partner owes next, then what we owe. Use only the facts in the JSON. No filler.</p>
            <p>The model never invents a date or a figure because it never sees anything but the rows. If the call fails, the drawer falls back to a template built from the same rows, and drafts are cached per partner per day so repeated clicks don't re-bill.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              why build it this way?
            </div>
          </div>

          {/* Assistant — design */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p className="mb-3"><span className="font-semibold">Because the job it replaces is noticing, nudging, escalating, and documenting — and all four have to be boring and reliable.</span> So the design choices follow from that:</p>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li><span className="font-semibold">Computed, never stored.</span> Health and priority are derived on every read. There's one source of truth, and the sweep can't drift from the UI.</li>
              <li><span className="font-semibold">One function, two callers.</span> The cron and the button hit the same code path, so the demo is the production behavior, not a simulation of it.</li>
              <li><span className="font-semibold">Dates relative to today.</span> The seed script places every due date and term end relative to the current day, so the queue is always live and the first sweep always has something to do.</li>
              <li><span className="font-semibold">Plain language in the UI.</span> "Needs a hand," "partner owes," "3 days late" — the jargon lives in tooltips, not in the labels.</li>
            </ul>
            <p>The ops lead's real win isn't the dashboard. It's that on a Tuesday morning a written notice is already queued and a renewal task already exists, and nobody had to remember.</p>
          </div>

          {/* User */}
          <div className="flex justify-end mb-6">
            <div className="max-w-[88%] md:max-w-[80%] rounded-2xl bg-[#2a2a28] px-4 py-2.5 text-[14px] md:text-[15px] text-[#ececec]">
              stack?
            </div>
          </div>

          {/* Assistant — stack */}
          <div className="font-lora text-[15px] md:text-[16px] leading-relaxed text-[#ece9e2] mb-6">
            <p><span className="font-semibold">Python 3.12 + FastAPI + SQLAlchemy</span> for the API and sweep, with the rules in one pure module and a pytest suite of 49 tests. <span className="font-semibold">Postgres on Supabase</span> in production, SQLite locally, four tables: agreements, obligations, sla_metrics, and an append-only events log. <span className="font-semibold">Next.js 15 + Tailwind</span> for the desk, styled after Robinhood's two-column layout. <span className="font-semibold">GitHub Actions</span> cron for the schedule, a <span className="font-semibold">Slack</span> incoming webhook for the digest, and <span className="font-semibold">Claude</span> for the drafts. Both halves deploy to Vercel.</p>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-1 mt-3 text-[#8a8a85]">
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Copy size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Play size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsUp size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><ThumbsDown size={16} /></button>
            <button className="p-1.5 rounded-md hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><RotateCw size={16} /></button>
          </div>

          {/* Claude asterisk */}
          <div className="mt-4">
            <ClaudeAsterisk size={36} color="#c96442" />
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 px-6 pb-3">
        <div className="relative max-w-[720px] mx-auto">
          <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl">
            <div className="px-4 py-3.5">
              <span className="text-[15px] text-[#6a6a66]">Ask about Partner SLA Desk</span>
            </div>
          </div>
          <p className="text-center text-[11px] text-[#5a5a56] mt-2.5">Claude is AI and can make mistakes. Please double-check responses.</p>
        </div>
      </div>
    </main>
  )
}

function ClaudeProjectSlaDeskView({ onNavigate }: { onNavigate: (v: string) => void }) {
  return (
    <main className="flex-1 flex flex-col h-full bg-[#1a1a1a] overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1080px] mx-auto px-4 md:px-8 pt-8 pb-20">
          {/* Back link */}
          <button
            onClick={() => onNavigate('projects')}
            className="flex items-center gap-1.5 mb-6 text-[13px] text-[#9a9a95] hover:text-[#cfcfca] transition-colors"
          >
            <ArrowLeft size={15} />
            <span>All projects</span>
          </button>

          {/* Title row */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="font-lora text-[30px] text-[#ece9e2] mb-1">Partner SLA Desk</h1>
              <p className="text-[14px] text-[#9a9a95]">SLA contract manager</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0 text-[#9a9a95]">
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Star size={18} /></button>
              <button className="p-2 rounded-lg hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><MoreHorizontal size={18} /></button>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Left: composer + chats */}
            <div className="flex-1 min-w-0">
              {/* Composer */}
              <div className="rounded-2xl bg-[#252525] border border-[#34342f] shadow-xl mb-6">
                <div className="px-4 pt-4 pb-2">
                  <span className="text-[15px] text-[#6a6a66]">Learn More!</span>
                </div>
                <div className="flex items-center justify-end px-3 pb-3">
                  <ModelSelector openUp={false} alignRight />
                </div>
              </div>

              {/* Chat list */}
              <div>
                <button
                  onClick={() => onNavigate('sladesk')}
                  className="flex items-center justify-between w-full px-3 py-3.5 text-left border-b border-[#262624] hover:bg-[#222220] transition-colors"
                >
                  <span className="text-[14px] text-[#d4d2cc]">What's Partner SLA Desk?</span>
                  <span className="text-[13px] text-[#6a6a66] flex-shrink-0 ml-4">Last message just now</span>
                </button>
              </div>
            </div>

            {/* Right: unified panel */}
            <div className="lg:w-[400px] flex-shrink-0">
              <div className="rounded-2xl bg-[#202020] border border-[#2d2d2a] overflow-hidden">
                {/* Instructions */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Instructions</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#6a6a66] mb-2">Keeps every partner agreement's obligations on time, on both sides. A daily sweep notices, nudges, escalates, and documents; the desk shows what needs a hand today. Partners are real, every figure is illustrative.</p>
                  <ul className="text-[13px] leading-relaxed text-[#6a6a66] list-disc pl-4 space-y-1">
                    <li>Ranked attention queue: severity × tier ÷ days left</li>
                    <li>Three-rung escalation ladder, one step per day</li>
                    <li>Auto-opens service-credit claims and renewal decisions</li>
                    <li>Idempotent sweep on a weekday cron, Slack digest</li>
                    <li>Claude-written check-in emails from live rows only</li>
                  </ul>
                </div>

                <div className="h-px bg-[#2d2d2a]" />

                {/* Files */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[14px] font-medium text-[#ece9e2]">Files</span>
                    <button className="p-1 rounded-md text-[#9a9a95] hover:bg-[#2a2a28] hover:text-[#cfcfca] transition-colors"><Plus size={16} /></button>
                  </div>
                  <SlaDeskFilesCarousel />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function ChromeLogo({ size = 40 }: { size?: number }) {
  return <img src="/chrome-icon.png" width={size} height={size} alt="Google Chrome" draggable={false} style={{ display: 'block' }} />
}

function Dock({ running, minimized, onOpenChrome, onRestore, onOpenTerminal, terminalRunning, terminalMinimized, onRestoreTerminal }: { running: boolean; minimized: boolean; onOpenChrome: () => void; onRestore: () => void; onOpenTerminal: () => void; terminalRunning: boolean; terminalMinimized: boolean; onRestoreTerminal: () => void }) {
  const isMobile = useIsMobile()
  // Clear the phone's home indicator / safe area so the dock stays fully visible.
  const bottom = isMobile ? 'calc(env(safe-area-inset-bottom, 0px) + 14px)' : 8
  return (
    <div style={{ position: 'absolute', bottom, left: '50%', transform: 'translateX(-50%)', zIndex: 60 }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6, padding: '4px 8px',
        background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.22)',
        borderRadius: 16, backdropFilter: 'blur(28px) saturate(1.6)', WebkitBackdropFilter: 'blur(28px) saturate(1.6)',
        boxShadow: '0 12px 34px rgba(0,0,0,0.38)',
      }}>
        {/* Chrome app */}
        <button
          onClick={onOpenChrome}
          title="Google Chrome"
          aria-label="Google Chrome"
          className="group"
          style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}
        >
          <span
            className="transition-transform duration-150 group-hover:-translate-y-1 group-hover:scale-105"
            style={{ width: 44, height: 44, borderRadius: 11, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 8px rgba(0,0,0,0.18)' }}
          >
            <ChromeLogo size={38} />
          </span>
          <span style={{ width: 3.5, height: 3.5, borderRadius: '50%', background: running ? 'rgba(255,255,255,0.92)' : 'transparent' }} />
        </button>

        {/* Terminal app */}
        <button
          onClick={onOpenTerminal}
          title="Terminal"
          aria-label="Terminal"
          className="group"
          style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}
        >
          <span
            className="transition-transform duration-150 group-hover:-translate-y-1 group-hover:scale-105"
            style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 8px rgba(0,0,0,0.18)', overflow: 'hidden' }}
          >
            <img src="/terminal-icon.png" width={48} height={48} alt="Terminal" draggable={false} style={{ display: 'block', width: 48, height: 48, objectFit: 'cover' }} />
          </span>
          <span style={{ width: 3.5, height: 3.5, borderRadius: '50%', background: terminalRunning ? 'rgba(255,255,255,0.92)' : 'transparent' }} />
        </button>

        {/* Minimized windows — appear to the right, past a divider */}
        {(minimized || terminalMinimized) && (
          <span style={{ width: 1, height: 38, background: 'rgba(255,255,255,0.32)', margin: '0 2px' }} />
        )}
        {minimized && (
          <button
            onClick={onRestore}
            title="Claude — Google Chrome"
            aria-label="Restore window"
            className="group"
            style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}
          >
            <span
              className="transition-transform duration-150 group-hover:-translate-y-1 group-hover:scale-105"
              style={{ width: 44, height: 44, borderRadius: 11, background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 8px rgba(0,0,0,0.18)' }}
            >
              <svg width="24" height="24" viewBox="0 0 100 100"><path d={CLAUDE_SYMBOL_PATH} fill="#d97757" /></svg>
            </span>
          </button>
        )}
        {terminalMinimized && (
          <button
            onClick={onRestoreTerminal}
            title="Terminal — -zsh"
            aria-label="Restore terminal"
            className="group"
            style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}
          >
            <span
              className="transition-transform duration-150 group-hover:-translate-y-1 group-hover:scale-105"
              style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 8px rgba(0,0,0,0.18)', overflow: 'hidden' }}
            >
              <img src="/terminal-icon.png" width={48} height={48} alt="Terminal" draggable={false} style={{ display: 'block', width: 48, height: 48, objectFit: 'cover' }} />
            </span>
          </button>
        )}
      </div>
    </div>
  )
}

const VALID_VIEWS = ['home', 'code', 'marathon', 'chats', 'projects', 'project-blackbox', 'blackbox', 'project-basis', 'basis', 'project-sladesk', 'sladesk', 'project-autowallet', 'autowallet', 'project-mitre', 'project-genxl', 'project-personal', 'principles', 'favthings', 'genxl', 'howthisworks', 'mitre', 'whoami', 'books', 'restaurants']
// Read the current destination from the URL hash (e.g. "#view=favthings&terminal=1").
function readUrlState() {
  const p = new URLSearchParams(window.location.hash.replace(/^#/, ''))
  const v = p.get('view') || 'home'
  return { view: VALID_VIEWS.includes(v) ? v : 'home', terminal: p.get('terminal') === '1' }
}

export default function App() {
  const initUrl = readUrlState()
  const [view, setView] = useState(initUrl.view)
  const [windowOpen, setWindowOpen] = useState(true)
  const [minimized, setMinimized] = useState(false)
  const [maximized, setMaximized] = useState(false)
  const isMobile = useIsMobile()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [showTerminal, setShowTerminal] = useState(initUrl.terminal)
  const [terminalMinimized, setTerminalMinimized] = useState(false)
  const openTerminal = () => { setShowTerminal(true); setTerminalMinimized(false) }

  // Persist the current destination to the URL so it can be copied / restored.
  useEffect(() => {
    const p = new URLSearchParams()
    if (view !== 'home') p.set('view', view)
    if (showTerminal) p.set('terminal', '1')
    const q = p.toString()
    const url = q ? `#${q}` : window.location.pathname + window.location.search
    window.history.replaceState(null, '', url)
  }, [view, showTerminal])

  // Respond to manual URL edits / back-forward navigation.
  useEffect(() => {
    const onHash = () => { const r = readUrlState(); setView(r.view); setShowTerminal(r.terminal) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Floating-window geometry (coords relative to the desktop area below the menu bar).
  const MENUBAR_H = 30                 // menu bar height (also the desktop area's top offset)
  const DOCK_RESERVED = 70             // vertical space the dock occupies at the bottom
  const MIN_W = 520, MIN_H = 380
  const maxBottom = () => window.innerHeight - MENUBAR_H - DOCK_RESERVED  // window bottom can't pass this
  // Proportional geometry that keeps the whole mock window inside the viewport.
  const defaultGeom = () => {
    const w = Math.max(MIN_W, Math.round(window.innerWidth * 0.94))
    const h = Math.max(MIN_H, Math.min(Math.round(window.innerHeight * 0.90), maxBottom() - 14))
    return { w, h, x: Math.round((window.innerWidth - w) / 2), y: 6 }
  }
  const [winSize, setWinSize] = useState(() => { const g = defaultGeom(); return { w: g.w, h: g.h } })
  const [winPos, setWinPos] = useState(() => { const g = defaultGeom(); return { x: g.x, y: g.y } })
  const [resizing, setResizing] = useState(false)
  const [dragging, setDragging] = useState(false)
  const resizeRef = useRef({ dir: '', startX: 0, startY: 0, startW: 0, startH: 0, startLeft: 0, startTop: 0 })
  const dragRef = useRef({ offX: 0, offY: 0 })

  useEffect(() => {
    if (!resizing) return
    const move = (e: MouseEvent) => {
      const r = resizeRef.current
      const dx = e.clientX - r.startX
      const dy = e.clientY - r.startY
      const right = r.startLeft + r.startW
      const bottom = r.startTop + r.startH
      const botLimit = maxBottom()
      let w = r.startW, h = r.startH, x = r.startLeft, y = r.startTop
      if (r.dir.includes('e')) w = Math.min(window.innerWidth - r.startLeft, Math.max(MIN_W, r.startW + dx))
      if (r.dir.includes('s')) h = Math.min(botLimit - r.startTop, Math.max(MIN_H, r.startH + dy))
      if (r.dir.includes('w')) { w = Math.max(MIN_W, r.startW - dx); x = right - w; if (x < 0) { x = 0; w = right } }
      if (r.dir.includes('n')) { h = Math.max(MIN_H, r.startH - dy); y = bottom - h; if (y < 0) { y = 0; h = bottom } }
      setWinSize({ w, h })
      setWinPos({ x, y })
    }
    const up = () => setResizing(false)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
  }, [resizing])

  useEffect(() => {
    if (!dragging) return
    const move = (e: MouseEvent) => {
      const botLimit = maxBottom()
      let x = e.clientX - dragRef.current.offX
      let y = e.clientY - dragRef.current.offY
      x = Math.max(0, Math.min(x, window.innerWidth - winSize.w))
      y = Math.max(0, Math.min(y, botLimit - winSize.h))
      setWinPos({ x, y })
    }
    const up = () => setDragging(false)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
  }, [dragging, winSize])

  // Keep the floating window fitted to the viewport as the browser is resized.
  useEffect(() => {
    if (maximized || isMobile) return  // full-screen branch fills the viewport on its own
    const onResize = () => {
      const g = defaultGeom()
      setWinSize({ w: g.w, h: g.h })
      setWinPos({ x: g.x, y: g.y })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [maximized, isMobile])

  const startResize = (dir: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    resizeRef.current = { dir, startX: e.clientX, startY: e.clientY, startW: winSize.w, startH: winSize.h, startLeft: winPos.x, startTop: winPos.y }
    setResizing(true)
  }

  const startDrag = (e: React.MouseEvent) => {
    if (maximized || isMobile) return
    if ((e.target as HTMLElement).closest('button, a, input')) return  // don't drag when hitting controls
    dragRef.current = { offX: e.clientX - winPos.x, offY: e.clientY - winPos.y }
    setDragging(true)
  }

  // The browser window: Chrome chrome + the Claude app.
  const navigate = (v: string) => { setView(v); setDrawerOpen(false) }

  const windowChrome = (
    <>
      <div className="flex flex-col flex-shrink-0 bg-[#1d1d1f]">
        <ChromeTabStrip
          onClose={() => { setMinimized(false); setWindowOpen(false) }}
          onMinimize={() => setMinimized(true)}
          onMaximize={() => setMaximized(m => !m)}
          onDragStart={startDrag}
        />
        <ChromeToolbar onMenu={() => setDrawerOpen(true)} />
        <BookmarksBar />
      </div>

      {/* Claude App */}
      <div className="flex flex-1 overflow-hidden bg-[#1a1a1a]">
        <ClaudeSidebar onNavigate={navigate} isMobile={isMobile} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        {view === 'home' && <ClaudeHomeView />}
        {view === 'code' && <ClaudeCodeView onOpenTerminal={openTerminal} />}
        {view === 'marathon' && <ClaudeChatView />}
        {view === 'chats' && <ClaudeChatsView onNavigate={navigate} />}
        {view === 'projects' && <ClaudeProjectsView onNavigate={navigate} />}
        {view === 'project-blackbox' && <ClaudeProjectBlackBoxView onNavigate={navigate} />}
        {view === 'blackbox' && <ClaudeChatViewBlackBox />}
        {view === 'project-basis' && <ClaudeProjectBasisView onNavigate={navigate} />}
        {view === 'project-sladesk' && <ClaudeProjectSlaDeskView onNavigate={navigate} />}
        {view === 'project-autowallet' && <ClaudeProjectAutoWalletView onNavigate={navigate} />}
        {view === 'project-mitre' && <ClaudeProjectMITREView onNavigate={navigate} />}
        {view === 'project-genxl' && <ClaudeProjectGenxlView onNavigate={navigate} />}
        {view === 'project-personal' && <ClaudeProjectPersonalView onNavigate={navigate} />}
        {view === 'howthisworks' && <ClaudeChatViewHowThisWorks />}
        {view === 'mitre' && <ClaudeChatViewMITRE />}
        {view === 'autowallet' && <ClaudeChatViewAutoWallet />}
        {view === 'basis' && <ClaudeChatViewBasis />}
        {view === 'sladesk' && <ClaudeChatViewSlaDesk />}
        {view === 'principles' && <ClaudeChatViewPrinciples />}
        {view === 'favthings' && <ClaudeChatViewFavThings />}
        {view === 'genxl' && <ClaudeChatViewGenxl />}
        {view === 'whoami' && <ClaudeChatViewWhoAmI />}
        {view === 'books' && <ClaudeChatViewBooks />}
        {view === 'restaurants' && <ClaudeChatViewRestaurants />}
      </div>
    </>
  )

  const resizeHandles = (
    <>
      <div onMouseDown={startResize('n')}  style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, cursor: 'ns-resize', zIndex: 40 }} />
      <div onMouseDown={startResize('s')}  style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 6, cursor: 'ns-resize', zIndex: 40 }} />
      <div onMouseDown={startResize('e')}  style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: 6, cursor: 'ew-resize', zIndex: 40 }} />
      <div onMouseDown={startResize('w')}  style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 6, cursor: 'ew-resize', zIndex: 40 }} />
      <div onMouseDown={startResize('nw')} style={{ position: 'absolute', top: 0, left: 0, width: 16, height: 16, cursor: 'nwse-resize', zIndex: 41 }} />
      <div onMouseDown={startResize('ne')} style={{ position: 'absolute', top: 0, right: 0, width: 16, height: 16, cursor: 'nesw-resize', zIndex: 41 }} />
      <div onMouseDown={startResize('sw')} style={{ position: 'absolute', bottom: 0, left: 0, width: 16, height: 16, cursor: 'nesw-resize', zIndex: 41 }} />
      <div onMouseDown={startResize('se')} style={{ position: 'absolute', bottom: 0, right: 0, width: 16, height: 16, cursor: 'nwse-resize', zIndex: 41 }} />
    </>
  )

  return (
    <div
      className="flex flex-col w-screen overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: 'url(/sequoia-sunrise.jpeg)', height: '100dvh' }}
    >
      <MacMenuBar />

      <div className="relative flex-1 overflow-hidden">
        {windowOpen && !minimized ? (
          maximized ? (
            // Green button → true full screen: covers the menu bar and the dock.
            <div className="fixed inset-0 z-[100] flex flex-col overflow-hidden">
              {windowChrome}
            </div>
          ) : isMobile ? (
            <div className="absolute inset-0 flex flex-col overflow-hidden">
              {windowChrome}
            </div>
          ) : (
            <div
              className="absolute flex flex-col overflow-hidden rounded-[10px] border border-black/40 shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
              style={{ left: winPos.x, top: winPos.y, width: winSize.w, height: winSize.h }}
            >
              {windowChrome}
              {resizeHandles}
            </div>
          )
        ) : null}
        {/* When the window is closed the wallpaper shows through. Reopening is only
            possible via the dock's Chrome icon — clicking the wallpaper does nothing. */}

        {/* Desktop: dock always shows. Mobile: only when the window is exed out
            (or a terminal is minimized and needs restoring). */}
        {(!isMobile || !windowOpen || (showTerminal && terminalMinimized)) && (
          <Dock
            running={windowOpen}
            minimized={windowOpen && minimized}
            onOpenChrome={() => { setMinimized(false); setWindowOpen(true) }}
            onRestore={() => { setMinimized(false); setWindowOpen(true) }}
            onOpenTerminal={openTerminal}
            terminalRunning={showTerminal}
            terminalMinimized={showTerminal && terminalMinimized}
            onRestoreTerminal={() => setTerminalMinimized(false)}
          />
        )}

        {showTerminal && !terminalMinimized && (
          <TerminalWindow
            onClose={() => { setShowTerminal(false); setTerminalMinimized(false) }}
            onMinimize={() => setTerminalMinimized(true)}
          />
        )}
      </div>
    </div>
  )
}
