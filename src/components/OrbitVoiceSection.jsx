import { Room, RoomEvent, Track } from 'livekit-client';
import { useCallback, useEffect, useRef, useState } from 'react';
import BentoCard from './BentoCard';
import RobotCanvas from './RobotCanvas';
import ScrollReveal from './ScrollReveal';

const IDLE_TIMEOUT_MS = 60_000;
const MAX_SESSION_MS = 240_000;
const DAILY_STORAGE_KEY = 'orbit_daily_sessions';
const DAILY_WINDOW_MS = 24 * 60 * 60 * 1000;
const DAILY_MAX_SESSIONS = 2;
const DAILY_LIMIT_MESSAGE =
  'Daily demo limit reached (2 sessions/day). Feel free to explore the portfolio or reach out to Rama directly!';

function getClientDailyUsage() {
  try {
    const raw = window.localStorage.getItem(DAILY_STORAGE_KEY);
    if (!raw) return { count: 0, resetAt: Date.now() + DAILY_WINDOW_MS };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.resetAt !== 'number' || Date.now() > parsed.resetAt) {
      return { count: 0, resetAt: Date.now() + DAILY_WINDOW_MS };
    }
    return { count: Number(parsed.count) || 0, resetAt: parsed.resetAt };
  } catch {
    return { count: 0, resetAt: Date.now() + DAILY_WINDOW_MS };
  }
}

function incrementClientDailyUsage() {
  try {
    const current = getClientDailyUsage();
    const next = {
      count: current.count + 1,
      resetAt: current.resetAt,
    };
    window.localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

export default function OrbitVoiceSection({ onVoiceStateChange, onRegisterVolumeReader }) {
  const [voiceState, setVoiceState] = useState('idle'); // 'idle' | 'connecting' | 'listening' | 'thinking' | 'speaking' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [outputLevel, setOutputLevel] = useState(0);

  const roomRef = useRef(null);
  const audioContainerRef = useRef(null);
  const analyserCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const analyserDataRef = useRef(null);
  const outputLevelRef = useRef(0);
  const isDisconnectingRef = useRef(false);
  const lastActivityAtRef = useRef(0);
  const idleIntervalRef = useRef(null);
  const maxSessionTimerRef = useRef(null);

  const updateState = useCallback(
    (nextState) => {
      setVoiceState(nextState);
      onVoiceStateChange?.(nextState);
    },
    [onVoiceStateChange]
  );

  const getLocalOutputVolume = useCallback(() => {
    return outputLevelRef.current;
  }, []);

  useEffect(() => {
    onRegisterVolumeReader?.(getLocalOutputVolume);
    return () => {
      onRegisterVolumeReader?.(null);
    };
  }, [getLocalOutputVolume, onRegisterVolumeReader]);

  // Sample real-time audio volume from the LiveKit agent's audio track while speaking
  useEffect(() => {
    if (voiceState !== 'speaking') {
      outputLevelRef.current = 0;
      return;
    }

    let rafId = 0;
    const sampleVolume = (now) => {
      let level = 0;
      if (analyserRef.current && analyserDataRef.current) {
        analyserRef.current.getByteFrequencyData(analyserDataRef.current);
        let sum = 0;
        for (let i = 0; i < analyserDataRef.current.length; i += 1) {
          sum += analyserDataRef.current[i];
        }
        level = sum / (analyserDataRef.current.length * 160);
      } else {
        level = 0.42 + 0.32 * Math.sin(now * 0.016);
      }
      const clamped = Math.min(Math.max(level, 0.1), 1);
      outputLevelRef.current = clamped;
      setOutputLevel(clamped);
      rafId = window.requestAnimationFrame(sampleVolume);
    };

    rafId = window.requestAnimationFrame(sampleVolume);
    return () => {
      window.cancelAnimationFrame(rafId);
      outputLevelRef.current = 0;
      setOutputLevel(0);
    };
  }, [voiceState]);

  const clearSessionTimers = useCallback(() => {
    if (idleIntervalRef.current) {
      window.clearInterval(idleIntervalRef.current);
      idleIntervalRef.current = null;
    }
    if (maxSessionTimerRef.current) {
      window.clearTimeout(maxSessionTimerRef.current);
      maxSessionTimerRef.current = null;
    }
  }, []);

  const cleanupAudio = useCallback(() => {
    if (analyserCtxRef.current) {
      analyserCtxRef.current.close().catch(() => {});
      analyserCtxRef.current = null;
      analyserRef.current = null;
      analyserDataRef.current = null;
    }
    if (audioContainerRef.current) {
      audioContainerRef.current.innerHTML = '';
    }
  }, []);

  const disconnectRoom = useCallback(async () => {
    if (isDisconnectingRef.current) return;
    isDisconnectingRef.current = true;
    clearSessionTimers();

    const activeRoom = roomRef.current;
    roomRef.current = null;

    if (activeRoom) {
      try {
        await activeRoom.disconnect();
      } catch {
        // Ignore disconnect errors
      }
    }

    cleanupAudio();
    updateState('idle');
    isDisconnectingRef.current = false;
  }, [cleanupAudio, clearSessionTimers, updateState]);

  // Disconnect cleanly on tab switch, window close, or unmount
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && roomRef.current) {
        disconnectRoom();
      }
    };

    const handlePageExit = () => {
      clearSessionTimers();
      if (roomRef.current) {
        roomRef.current.disconnect().catch(() => {});
        roomRef.current = null;
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageExit);
    window.addEventListener('beforeunload', handlePageExit);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageExit);
      window.removeEventListener('beforeunload', handlePageExit);
      clearSessionTimers();
      if (roomRef.current) {
        roomRef.current.disconnect().catch(() => {});
        roomRef.current = null;
      }
      cleanupAudio();
    };
  }, [cleanupAudio, clearSessionTimers, disconnectRoom]);

  const attachAgentAudio = useCallback(
    (track) => {
      if (!audioContainerRef.current) return;
      const audioEl = track.attach();
      audioEl.autoplay = true;
      audioEl.playsInline = true;
      audioContainerRef.current.appendChild(audioEl);

      // Attach Web Audio AnalyserNode for live robot speaking animation
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        analyserCtxRef.current = ctx;
        const mediaStream = new MediaStream([track.mediaStreamTrack]);
        const source = ctx.createMediaStreamSource(mediaStream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        source.connect(analyser);
        analyserRef.current = analyser;
        analyserDataRef.current = new Uint8Array(analyser.frequencyBinCount);
      } catch {
        // Fallback sine pulse will still animate
      }
    },
    []
  );

  const handleMicClick = useCallback(async () => {
    if (
      voiceState === 'connecting' ||
      voiceState === 'listening' ||
      voiceState === 'thinking' ||
      voiceState === 'speaking'
    ) {
      await disconnectRoom();
      return;
    }

    const usage = getClientDailyUsage();
    if (usage.count >= DAILY_MAX_SESSIONS) {
      setErrorMessage(DAILY_LIMIT_MESSAGE);
      updateState('error');
      return;
    }

    setErrorMessage('');
    updateState('connecting');

    try {
      const tokenRes = await fetch('/api/livekit-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const tokenData = await tokenRes.json().catch(() => ({}));

      if (tokenRes.status === 429) {
        throw new Error(tokenData?.error || DAILY_LIMIT_MESSAGE);
      }

      if (!tokenRes.ok || !tokenData.serverUrl || !tokenData.participantToken) {
        throw new Error(tokenData?.error || 'Unable to start LiveKit voice session.');
      }

      incrementClientDailyUsage();

      const room = new Room({
        adaptiveStream: true,
        dynacast: true,
      });
      roomRef.current = room;

      room.on(RoomEvent.TrackSubscribed, (track) => {
        if (track.kind === Track.Kind.Audio) {
          attachAgentAudio(track);
        }
      });

      room.on(RoomEvent.TrackUnsubscribed, (track) => {
        track.detach().forEach((el) => el.remove());
      });

      room.on(RoomEvent.ParticipantAttributesChanged, (changed, participant) => {
        if (!participant.isLocal && changed['lk.agent.state']) {
          const agentState = changed['lk.agent.state'];
          if (agentState === 'listening') {
            updateState('listening');
          } else if (agentState === 'thinking') {
            lastActivityAtRef.current = Date.now();
            updateState('thinking');
          } else if (agentState === 'speaking') {
            lastActivityAtRef.current = Date.now();
            updateState('speaking');
          } else if (agentState === 'initializing') {
            updateState('connecting');
          }
        }
      });

      room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
        if (speakers.length > 0) {
          lastActivityAtRef.current = Date.now();
        }
        const agentSpeaking = speakers.some((s) => !s.isLocal);
        if (agentSpeaking) {
          updateState('speaking');
        } else if (roomRef.current && room.state === 'connected') {
          updateState('listening');
        }
      });

      room.on(RoomEvent.Disconnected, () => {
        clearSessionTimers();
        roomRef.current = null;
        cleanupAudio();
        if (!isDisconnectingRef.current) {
          updateState('idle');
        }
      });

      await room.connect(tokenData.serverUrl, tokenData.participantToken);
      await room.localParticipant.setMicrophoneEnabled(true);

      // Start 80s idle timeout & 5-minute max session cap
      clearSessionTimers();
      lastActivityAtRef.current = Date.now();
      idleIntervalRef.current = window.setInterval(() => {
        if (Date.now() - lastActivityAtRef.current >= IDLE_TIMEOUT_MS) {
          disconnectRoom();
        }
      }, 1000);
      maxSessionTimerRef.current = window.setTimeout(() => {
        disconnectRoom();
      }, MAX_SESSION_MS);

      updateState('listening');
    } catch (err) {
      clearSessionTimers();
      if (roomRef.current) {
        roomRef.current.disconnect().catch(() => {});
        roomRef.current = null;
      }
      cleanupAudio();
      const msg =
        err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError'
          ? 'Microphone permission was denied. Please allow mic access and try again.'
          : err?.message || 'Unable to connect to ORBIT right now. Please try again.';
      setErrorMessage(msg);
      updateState('error');
    }
  }, [attachAgentAudio, cleanupAudio, clearSessionTimers, disconnectRoom, updateState, voiceState]);

  const isActive =
    voiceState === 'connecting' ||
    voiceState === 'listening' ||
    voiceState === 'thinking' ||
    voiceState === 'speaking';

  const statusLabel = {
    idle: 'READY WHEN YOU ARE',
    connecting: 'CONNECTING TO ORBIT...',
    listening: 'LISTENING...',
    thinking: 'THINKING...',
    speaking: 'SPEAKING...',
    error: 'READY WHEN YOU ARE',
  }[voiceState];

  const speakScale = voiceState === 'speaking' ? 1 + outputLevel * 0.3 : 1;

  return (
    <ScrollReveal>
      <section id="lets-talk" className="scroll-mt-28 pb-10">
        {/* Hidden container for LiveKit remote audio playback */}
        <div ref={audioContainerRef} className="hidden" aria-hidden="true" />

        <BentoCard>
          <div className="p-8 sm:p-12 lg:p-14">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left Column: Editorial Intro */}
              <div className="text-center lg:col-span-6 lg:text-left">
                <h2 className="font-display text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-5xl">
                  Curious about my work?
                </h2>
                <p className="mt-2 font-display text-3xl leading-tight font-bold text-violet-400 sm:text-4xl lg:text-5xl">
                  Let&apos;s talk.
                </p>

                <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300 mx-auto lg:mx-0">
                  Meet ORBIT, my voice AI assistant. Explore my AI projects, Agentic AI, MCP
                  integrations and technical interests through a real-time conversation.
                </p>

                <p className="mt-6 text-sm font-bold tracking-[0.16em] text-cyan-400 uppercase">
                  NO TYPING. JUST SPEAK.
                </p>

                {errorMessage && (
                  <p
                    role="alert"
                    className="mt-5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-200"
                  >
                    {errorMessage}
                  </p>
                )}
              </div>

              {/* Right Column: Live 3D Toy Robot + ORBIT Status + Large Glowing Mic CTA */}
              <div className="flex flex-col items-center lg:col-span-6">
                {/* 3D Toy Robot */}
                <div className="relative h-[260px] w-full max-w-[400px]">
                  <div
                    className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-violet-600/25 via-indigo-500/15 to-cyan-400/20 blur-3xl"
                    aria-hidden="true"
                  />
                  <RobotCanvas
                    className="relative z-10"
                    voiceState={voiceState}
                    getOutputVolume={getLocalOutputVolume}
                  />
                </div>

                {/* ORBIT Title & Live Status */}
                <h3 className="mt-5 font-display text-xl font-bold tracking-wide text-white">
                  ORBIT
                </h3>
                <p
                  aria-live="polite"
                  className={`mt-1 text-center text-xs font-semibold tracking-[0.18em] uppercase sm:text-sm ${
                    voiceState === 'speaking'
                      ? 'text-cyan-300'
                      : voiceState === 'listening'
                        ? 'text-violet-300'
                        : voiceState === 'thinking' || voiceState === 'connecting'
                          ? 'text-amber-300'
                          : 'text-cyan-400/90'
                  }`}
                >
                  {statusLabel}
                </p>

                {/* Large Glowing Microphone CTA */}
                <div className="relative mt-6 flex flex-col items-center justify-center">
                  {/* Audio-reactive / state glow */}
                  <div
                    aria-hidden="true"
                    style={{ transform: `scale(${speakScale.toFixed(3)})` }}
                    className={`pointer-events-none absolute h-40 w-40 rounded-full blur-2xl transition-all duration-150 ${
                      voiceState === 'speaking'
                        ? 'bg-gradient-to-tr from-cyan-400/70 via-violet-500/60 to-fuchsia-500/70 opacity-100'
                        : voiceState === 'listening'
                          ? 'bg-gradient-to-tr from-violet-500/65 to-cyan-400/65 opacity-100 animate-pulse'
                          : voiceState === 'thinking' || voiceState === 'connecting'
                            ? 'bg-violet-500/50 opacity-90 animate-ping'
                            : 'bg-gradient-to-tr from-violet-600/45 via-purple-500/35 to-cyan-400/40 opacity-90'
                    }`}
                  />

                  {/* Orbital state ring */}
                  <div
                    aria-hidden="true"
                    style={{
                      transform: `scale(${(1 + (voiceState === 'speaking' ? outputLevel * 0.16 : 0)).toFixed(3)})`,
                    }}
                    className={`pointer-events-none absolute h-32 w-32 rounded-full border-2 transition-transform duration-100 ${
                      voiceState === 'speaking'
                        ? 'border-cyan-300/85 shadow-[0_0_36px_rgba(34,211,238,0.65)]'
                        : voiceState === 'listening'
                          ? 'border-violet-300/80 shadow-[0_0_32px_rgba(139,92,246,0.6)] animate-pulse'
                          : voiceState === 'thinking' || voiceState === 'connecting'
                            ? 'border-dashed border-cyan-300/75 animate-spin'
                            : 'border-violet-400/45 shadow-[0_0_24px_rgba(139,92,246,0.35)]'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={handleMicClick}
                    aria-pressed={isActive}
                    aria-label={
                      isActive
                        ? 'Stop voice conversation with ORBIT'
                        : 'Start voice conversation with ORBIT'
                    }
                    title={isActive ? 'Tap to stop' : 'Tap to speak'}
                    className={`relative z-10 flex h-28 w-28 items-center justify-center rounded-full border-2 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#090818] cursor-pointer ${
                      isActive
                        ? 'border-cyan-300 bg-gradient-to-br from-cyan-500 via-violet-600 to-fuchsia-600 text-white shadow-[0_0_48px_rgba(34,211,238,0.75),0_0_24px_rgba(168,85,247,0.65)]'
                        : 'border-cyan-400/55 bg-gradient-to-br from-[#1d1442] via-[#151035] to-[#0e1b38] text-cyan-300 shadow-[0_0_40px_rgba(139,92,246,0.6),0_0_20px_rgba(34,211,238,0.35)] hover:scale-105 hover:border-cyan-300 hover:shadow-[0_0_52px_rgba(34,211,238,0.7),0_0_28px_rgba(139,92,246,0.65)]'
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-11 w-11 drop-shadow-[0_0_10px_rgba(34,211,238,0.65)]"
                      aria-hidden="true"
                    >
                      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                      <line x1="12" y1="19" x2="12" y2="22" />
                    </svg>
                  </button>
                </div>

                <span className="mt-4 text-sm font-semibold text-slate-200">
                  {isActive ? 'Tap to stop' : 'Tap to speak'}
                </span>
              </div>
            </div>

            {/* Bottom Footer Caption */}
            <div className="mt-10 border-t border-white/10 pt-5 text-center">
              <p className="text-xs font-medium tracking-[0.2em] text-slate-400 uppercase">
                POWERED BY LIVEKIT AGENTS • REAL-TIME VOICE AI
              </p>
            </div>
          </div>
        </BentoCard>
      </section>
    </ScrollReveal>
  );
}
