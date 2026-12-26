import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Microphone,
  Stop,
  ArrowCounterClockwise,
  Copy,
  Check,
  Sparkle,
} from '@phosphor-icons/react';
import { SPEAKER_TOPICS } from '../data/interactupData.js';
import { PillButton } from './PillButton.jsx';

const FILLER_WORDS = ['um', 'uh', 'like', 'basically', 'actually', 'literally', 'so', 'er', 'ah'];

function analyzeSpeech(transcript, topic, elapsedSec) {
  const clean = transcript.trim();
  const words = clean ? clean.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const duration = Math.max(elapsedSec, 5);
  const wpm = Math.round((wordCount / duration) * 60);

  let fillerCount = 0;
  const lower = clean.toLowerCase();
  FILLER_WORDS.forEach((fw) => {
    const matches = lower.match(new RegExp(`\\b${fw}\\b`, 'g'));
    if (matches) fillerCount += matches.length;
  });

  const topicWords = topic
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 4);
  const hits = topicWords.filter((tw) => lower.includes(tw)).length;
  const relevance = topicWords.length
    ? Math.min(98, Math.max(42, Math.round((hits / Math.max(2, topicWords.length * 0.45)) * 100)))
    : 75;

  const paceScore =
    wpm === 0 ? 0 : wpm >= 115 && wpm <= 160 ? 96 : Math.max(48, 96 - Math.abs(138 - wpm) * 0.7);
  const fillerPenalty = Math.min(35, fillerCount * 6);
  const fluency = wordCount === 0 ? 0 : Math.max(35, Math.min(99, Math.round(paceScore - fillerPenalty + 6)));

  const tips = [];
  if (wpm > 165) tips.push('Slow your cadence slightly so listeners absorb your opening claim.');
  else if (wpm > 0 && wpm < 105) tips.push('Add slightly more forward energy to maintain room momentum.');
  else if (wpm > 0) tips.push('Your speaking pace sits comfortably inside the clear executive band.');

  if (fillerCount >= 3) tips.push('Replace filler words with a deliberate one-second silent pause.');
  else tips.push('Strong filler discipline. Keep landing sentences cleanly.');

  if (relevance < 70) tips.push('Echo one keyword from the prompt in your first five seconds.');

  return { wordCount, wpm, fillerCount, relevance, fluency, tips };
}

export function SpeakerBooth({ reducedMotion }) {
  const [topic, setTopic] = useState(SPEAKER_TOPICS[0]);
  const [status, setStatus] = useState('idle'); // idle | recording | done
  const [timeLeft, setTimeLeft] = useState(30);
  const [transcript, setTranscript] = useState('');
  const [demoNotice, setDemoNotice] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const canvasRef = useRef(null);
  const timerRef = useRef(null);
  const rafRef = useRef(null);
  const streamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const recognitionRef = useRef(null);
  const startTimeRef = useRef(0);
  const transcriptRef = useRef('');

  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  const cleanupMedia = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  useEffect(() => () => cleanupMedia(), []);

  const drawIdleWave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(47, 107, 255, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x < w; x += 2) {
      const y = h / 2 + Math.sin(x * 0.025) * 4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };

  useEffect(() => {
    if (status === 'idle') drawIdleWave();
  }, [status]);

  const pickNextTopic = () => {
    const remaining = SPEAKER_TOPICS.filter((t) => t !== topic);
    const next = remaining[Math.floor(Math.random() * remaining.length)];
    setTopic(next);
  };

  const finishSession = (customText) => {
    const elapsed = Math.max(5, Math.round((Date.now() - startTimeRef.current) / 1000));
    const finalText = typeof customText === 'string' ? customText : transcriptRef.current;
    cleanupMedia();
    setStatus('done');
    setResult(analyzeSpeech(finalText, topic, Math.min(30, elapsed)));
  };

  const runSimulatedWave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;
    const render = () => {
      phase += 0.14;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = '#2F6BFF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 0; x < w; x += 2) {
        const amp = Math.sin(x / w * Math.PI) * 26;
        const y =
          h / 2 +
          Math.sin(x * 0.032 + phase) * amp * 0.65 +
          Math.sin(x * 0.068 - phase * 1.4) * amp * 0.35;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      rafRef.current = requestAnimationFrame(render);
    };
    render();
  };

  const startLiveWave = (stream) => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      runSimulatedWave();
      return;
    }
    const audioCtx = new AudioCtx();
    audioCtxRef.current = audioCtx;
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    const source = audioCtx.createMediaStreamSource(stream);
    source.connect(analyser);
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const render = () => {
      analyser.getByteTimeDomainData(dataArray);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = '#2F6BFF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const sliceWidth = w / dataArray.length;
      let x = 0;
      for (let i = 0; i < dataArray.length; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * h) / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceWidth;
      }
      ctx.lineTo(w, h / 2);
      ctx.stroke();
      rafRef.current = requestAnimationFrame(render);
    };
    render();
  };

  const startChallenge = async () => {
    setResult(null);
    setTranscript('');
    setDemoNotice('');
    setTimeLeft(30);
    setStatus('recording');
    startTimeRef.current = Date.now();

    // Try real microphone + Web Audio waveform
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        startLiveWave(stream);
      } catch {
        setDemoNotice('Microphone permission unavailable. You can type or run the sample transcript below.');
        runSimulatedWave();
      }
    } else {
      setDemoNotice('Live audio capture is unavailable in this browser. Sample diagnostic mode is ready.');
      runSimulatedWave();
    }

    // Try real browser SpeechRecognition if supported
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-IN';
        rec.onresult = (event) => {
          let combined = '';
          for (let i = 0; i < event.results.length; i++) {
            combined += event.results[i][0].transcript + ' ';
          }
          setTranscript(combined.trim());
        };
        rec.onerror = () => {};
        rec.start();
        recognitionRef.current = rec;
      } catch {}
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          finishSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const runSampleDemo = () => {
    const sample =
      'Silence creates real authority in the first five seconds of any pitch because listeners lean in when you pause. Rather than filling space with um or rushing your claim, state your single clearest insight directly, anchor it with one real student outcome, and finish with steady vocal composure so the room remembers your message.';
    setTranscript(sample);
    startTimeRef.current = Date.now() - 24000;
    finishSession(sample);
  };

  const handleCopyRecap = () => {
    if (!result) return;
    const text = `InteractUp 30-Second Speaker Booth | Fluency: ${result.fluency}/100 | Pace: ${result.wpm} WPM | Fillers: ${result.fillerCount} | Topic: "${topic}"`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  const reset = () => {
    cleanupMedia();
    setStatus('idle');
    setTimeLeft(30);
    setTranscript('');
    setResult(null);
    setDemoNotice('');
  };

  return (
    <section id="speaker-booth" className="scroll-mt-6 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1320px] mx-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          {/* Eyebrow 3 of 3 max on entire page */}
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-[0.18em] bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/20 mb-5">
            Interactive Studio
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            The 30-Second Speaker Booth.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Draw an impromptu prompt, speak for thirty seconds with a live vocal waveform, and inspect your pace, filler words, and fluency right in your browser.
          </p>
        </motion.div>

        <div className="mt-10 bezel-shell">
          <div className="bezel-core p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left stage: Topic, waveform, controls */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-secondary)]">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        status === 'recording' ? 'bg-red-500 animate-pulse' : 'bg-[var(--accent)]'
                      }`}
                    />
                    <span>
                      {status === 'recording'
                        ? 'Recording active'
                        : status === 'done'
                        ? 'Diagnostic complete'
                        : 'Microphone ready'}
                    </span>
                  </div>
                  <div className="font-mono-num font-semibold text-2xl text-[var(--text-primary)]">
                    00:{String(timeLeft).padStart(2, '0')}
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-xs font-medium text-[var(--text-muted)] mb-2">
                    Impromptu prompt
                  </div>
                  <p className="font-display font-semibold text-xl sm:text-2xl leading-snug text-[var(--text-primary)] tracking-tight">
                    {topic}
                  </p>
                </div>

                {/* Live waveform canvas */}
                <div className="mt-6 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] p-4">
                  <canvas
                    ref={canvasRef}
                    width={640}
                    height={96}
                    className="w-full h-24 block"
                  />
                </div>

                {demoNotice && (
                  <p className="mt-3 text-xs text-[var(--text-muted)]">{demoNotice}</p>
                )}

                {/* Editable live transcript so users without mic can test directly */}
                <div className="mt-5">
                  <label
                    htmlFor="speaker-transcript"
                    className="block text-xs font-medium text-[var(--text-muted)] mb-2"
                  >
                    Live speech transcript (or paste a practice response)
                  </label>
                  <textarea
                    id="speaker-transcript"
                    rows={3}
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    placeholder="Start recording to capture your voice automatically, or type a 30-second response here..."
                    className="w-full rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {status !== 'recording' ? (
                  <PillButton onClick={startChallenge} icon={Microphone}>
                    Start 30s challenge
                  </PillButton>
                ) : (
                  <PillButton onClick={() => finishSession()} icon={Stop}>
                    Finish and score
                  </PillButton>
                )}

                <PillButton
                  variant="secondary"
                  icon={Sparkle}
                  onClick={runSampleDemo}
                >
                  Score sample run
                </PillButton>

                <button
                  type="button"
                  onClick={pickNextTopic}
                  className="px-4 py-2.5 rounded-full text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--shell-bg)] transition-colors cursor-pointer"
                >
                  New prompt
                </button>

                {(status === 'done' || transcript) && (
                  <button
                    type="button"
                    onClick={reset}
                    aria-label="Reset speaker booth"
                    className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <ArrowCounterClockwise className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Right panel: Instant scorecard */}
            <div className="lg:col-span-5 bezel-core-subtle p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-semibold text-lg text-[var(--text-primary)]">
                    Diagnostic scorecard
                  </h3>
                  {result && (
                    <button
                      type="button"
                      onClick={handleCopyRecap}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy recap'}</span>
                    </button>
                  )}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  {[
                    { label: 'Fluency index', value: result ? `${result.fluency}` : '--' },
                    { label: 'Topic relevance', value: result ? `${result.relevance}%` : '--' },
                    { label: 'Pace (WPM)', value: result ? `${result.wpm}` : '--' },
                    { label: 'Filler words', value: result ? `${result.fillerCount}` : '--' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)] p-4"
                    >
                      <div className="font-mono-num font-bold text-2xl text-[var(--text-primary)]">
                        {stat.value}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--border)]">
                  <div className="text-xs font-semibold text-[var(--text-muted)] mb-3">
                    Coaching notes
                  </div>
                  {result ? (
                    <ul className="space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {result.tips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      Record a live response or click <strong className="font-semibold text-[var(--text-primary)]">Score sample run</strong> to inspect instant pacing, relevance, and filler-word feedback.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 text-xs text-[var(--text-muted)]">
                Audio stays local inside your browser. Zero cloud upload required.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

