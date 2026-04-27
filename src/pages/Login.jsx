import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  BookOpen, Eye, EyeOff, Lock, User, Mail,
  ArrowRight, CheckCircle2, Sparkles, GraduationCap,
  Brain, Search, Star,
} from 'lucide-react';

/* ─── tiny helpers ──────────────────────────────────────────────── */
const strengthOf = (p) => {
  let s = 0;
  if (p.length >= 8)          s++;
  if (/[A-Z]/.test(p))        s++;
  if (/[0-9]/.test(p))        s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s; // 0‒4
};
const strengthLabel = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];
const strengthColor = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#16a34a'];

/* ─── Left branding panel ────────────────────────────────────────── */
function BrandPanel({ mode }) {
  const features = [
    { icon: Brain,         text: 'AI-powered semantic search' },
    { icon: Search,        text: 'Discover 10 000+ research papers' },
    { icon: GraduationCap, text: 'Tailored for AI & ML domains' },
    { icon: Star,          text: 'Save & organise your library' },
  ];

  return (
    <div
      className="hidden lg:flex flex-col justify-between p-10 xl:p-14 relative overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #1e3a8a 0%, #312e81 50%, #4c1d95 100%)',
        minHeight: '100%',
      }}
    >
      {/* blobs */}
      {[
        { top:'-10%', left:'-10%', size:'380px', color:'rgba(99,102,241,0.35)' },
        { bottom:'-8%', right:'-8%',  size:'320px', color:'rgba(139,92,246,0.3)'  },
        { top:'40%',  left:'30%',   size:'200px', color:'rgba(59,130,246,0.2)'  },
      ].map((b, i) => (
        <div key={i} aria-hidden style={{
          position:'absolute', borderRadius:'50%',
          width: b.size, height: b.size,
          top: b.top, bottom: b.bottom, left: b.left, right: b.right,
          background: `radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
          filter:'blur(40px)',
        }} />
      ))}

      {/* Logo */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/30">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-bold text-xl font-serif-title tracking-tight">ScholarLens</span>
        </div>
        <p className="text-indigo-200 text-xs font-mono-tag uppercase tracking-widest">Research AI Platform</p>
      </div>

      {/* Headline */}
      <div className="relative z-10">
        <h2 className="text-3xl xl:text-4xl font-bold text-white leading-snug font-serif-title mb-4">
          {mode === 'signup'
            ? 'Join thousands of researchers'
            : 'Welcome back, researcher'}
        </h2>
        <p className="text-indigo-200 text-sm leading-relaxed mb-8">
          {mode === 'signup'
            ? 'Create your account and start discovering AI & ML research papers personalised for your projects.'
            : 'Sign in to continue your research journey and access your personalised paper library.'}
        </p>

        <div className="flex flex-col gap-3">
          {features.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5 text-indigo-200" />
              </div>
              <span className="text-indigo-100 text-sm">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom quote */}
      <div className="relative z-10 border-t border-white/20 pt-6">
        <p className="text-indigo-300 text-xs italic leading-relaxed">
          "The goal of science is to build better mousetraps. The goal of research is to build better scientists."
        </p>
        <p className="text-indigo-400 text-xs mt-1">— Anonymous</p>
      </div>
    </div>
  );
}

/* ─── Input row ──────────────────────────────────────────────────── */
function Field({ id, label, type='text', placeholder, icon: Icon, value, onChange,
                 rightEl, error, hint }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-700 mb-1.5">
        {label}
      </label>
      <div
        className="flex items-center gap-2.5 px-4 py-3 rounded-xl transition-all duration-200"
        style={{
          background: '#f8faff',
          border: `1.5px solid ${error ? '#fca5a5' : '#c7d2fe'}`,
          boxShadow: error ? '0 0 0 3px rgba(239,68,68,0.08)' : 'none',
        }}
      >
        {Icon && <Icon className="w-4 h-4 text-slate-400 shrink-0" />}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={id}
          required
          className="flex-1 bg-transparent text-slate-800 text-sm outline-none placeholder:text-slate-400"
        />
        {rightEl}
      </div>
      {error && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">⚠ {error}</p>}
      {hint && !error && <p className="text-slate-400 text-xs mt-1.5">{hint}</p>}
    </div>
  );
}

/* ─── Password strength bar ─────────────────────────────────────── */
function StrengthBar({ password }) {
  if (!password) return null;
  const s = strengthOf(password);
  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1,2,3,4].map((i) => (
          <div key={i} className="h-1 flex-1 rounded-full transition-all duration-300"
               style={{ background: i <= s ? strengthColor[s] : '#e2e8f0' }} />
        ))}
      </div>
      <p className="text-xs" style={{ color: strengthColor[s] }}>{strengthLabel[s]}</p>
    </div>
  );
}

/* ─── Main component ─────────────────────────────────────────────── */
export default function Login() {
  const { register, login } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode]       = useState('signin'); // 'signin' | 'signup'
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [globalErr, setGlobalErr] = useState('');

  /* sign-in fields */
  const [siId,   setSiId]   = useState('');
  const [siPass, setSiPass] = useState('');
  const [siShow, setSiShow] = useState(false);
  const [siErrs, setSiErrs] = useState({});

  /* sign-up fields */
  const [suName,    setSuName]    = useState('');
  const [suId,      setSuId]      = useState('');
  const [suPass,    setSuPass]    = useState('');
  const [suConfirm, setSuConfirm] = useState('');
  const [suShow,    setSuShow]    = useState(false);
  const [suCShow,   setSuCShow]   = useState(false);
  const [suErrs,    setSuErrs]    = useState({});

  const switchMode = (m) => {
    setMode(m);
    setGlobalErr('');
    setSuccess('');
    setSiErrs({});
    setSuErrs({});
  };

  /* ── Sign In submit ── */
  const handleSignIn = async (e) => {
    e.preventDefault();
    setGlobalErr('');
    const errs = {};
    if (!siId.trim())   errs.id   = 'User ID is required.';
    if (!siPass)        errs.pass = 'Password is required.';
    if (Object.keys(errs).length) { setSiErrs(errs); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const res = login({ userId: siId, password: siPass });
    setLoading(false);

    if (res.success) navigate('/', { replace: true });
    else setGlobalErr(res.error);
  };

  /* ── Sign Up submit ── */
  const handleSignUp = async (e) => {
    e.preventDefault();
    setGlobalErr('');
    const errs = {};
    if (!suName.trim())       errs.name    = 'Full name is required.';
    if (!suId.trim())         errs.id      = 'User ID is required.';
    else if (suId.length < 3) errs.id      = 'User ID must be at least 3 characters.';
    if (!suPass)              errs.pass    = 'Password is required.';
    else if (suPass.length < 6) errs.pass  = 'Password must be at least 6 characters.';
    if (suPass !== suConfirm) errs.confirm = 'Passwords do not match.';
    if (Object.keys(errs).length) { setSuErrs(errs); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const res = register({ name: suName, userId: suId, password: suPass });
    setLoading(false);

    if (res.success) {
      setSuccess(`Account created! Welcome, ${suName.split(' ')[0]} 🎉`);
      setTimeout(() => navigate('/', { replace: true }), 900);
    } else {
      setGlobalErr(res.error);
    }
  };

  /* ── shared button ── */
  const SubmitBtn = ({ label }) => (
    <button
      id={`auth-${mode}-submit`}
      type="submit"
      disabled={loading || !!success}
      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm text-white transition-all duration-200 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg mt-1"
      style={{ background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)' }}
    >
      {loading ? (
        <>
          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeOpacity="0.3"/>
            <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          Processing…
        </>
      ) : success ? (
        <><CheckCircle2 className="w-4 h-4"/> {success}</>
      ) : (
        <>{label} <ArrowRight className="w-4 h-4"/></>
      )}
    </button>
  );

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4"
         style={{ background: 'linear-gradient(135deg, #e8eeff 0%, #f0f4ff 40%, #eef2ff 100%)' }}>

      {/* Card */}
      <div
        className="animate-fade-in w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden"
        style={{ border: '1.5px solid rgba(203,213,255,0.6)', background: 'white' }}
      >
        <div className="grid lg:grid-cols-[1fr_1fr]" style={{ minHeight: '580px' }}>

          {/* ── Left panel ── */}
          <BrandPanel mode={mode} />

          {/* ── Right panel ── */}
          <div className="flex flex-col justify-center px-8 py-10 xl:px-12">

            {/* Top accent strip (mobile only) */}
            <div className="lg:hidden h-1 w-full mb-6 rounded-full"
                 style={{ background: 'linear-gradient(90deg,#2563eb,#7c3aed,#06b6d4)' }} />

            {/* Logo (mobile) */}
            <div className="lg:hidden flex items-center gap-2 mb-6">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                   style={{ background: 'linear-gradient(135deg,#2563eb,#7c3aed)' }}>
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-bold text-slate-900 font-serif-title text-lg leading-none">ScholarLens</p>
                <p className="text-[10px] font-mono-tag text-slate-400 uppercase tracking-widest">Research AI</p>
              </div>
            </div>

            {/* Tab switcher */}
            <div className="flex rounded-xl p-1 mb-7"
                 style={{ background: '#f1f5ff', border: '1px solid #e0e7ff' }}>
              {['signin','signup'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => switchMode(m)}
                  className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                  style={mode === m ? {
                    background: 'white',
                    color: '#2563eb',
                    boxShadow: '0 2px 8px rgba(37,99,235,0.12)',
                  } : { color: '#64748b' }}
                >
                  {m === 'signin' ? 'Sign In' : 'Sign Up'}
                </button>
              ))}
            </div>

            {/* Heading */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900 leading-tight">
                {mode === 'signin' ? 'Sign in to your account' : 'Create your account'}
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                {mode === 'signin'
                  ? 'Enter the ID and password you registered with.'
                  : 'Fill in your details to get started — free forever.'}
              </p>
            </div>

            {/* ── SIGN IN FORM ── */}
            {mode === 'signin' && (
              <form onSubmit={handleSignIn} className="flex flex-col gap-4">
                <Field
                  id="username" label="User ID"
                  placeholder="Your registered user ID"
                  icon={User}
                  value={siId} onChange={(e) => { setSiId(e.target.value); setSiErrs((p) => ({...p, id: ''})); setGlobalErr(''); }}
                  error={siErrs.id}
                />
                <Field
                  id="current-password" label="Password"
                  type={siShow ? 'text' : 'password'}
                  placeholder="Your password"
                  icon={Lock}
                  value={siPass} onChange={(e) => { setSiPass(e.target.value); setSiErrs((p) => ({...p, pass: ''})); setGlobalErr(''); }}
                  error={siErrs.pass}
                  rightEl={
                    <button type="button" onClick={() => setSiShow(v => !v)}
                            className="text-slate-400 hover:text-blue-500 transition-colors ml-1" aria-label="Toggle password">
                      {siShow ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                    </button>
                  }
                />

                {globalErr && <ErrorBanner msg={globalErr} />}

                <SubmitBtn label="Sign In" />

                <p className="text-center text-sm text-slate-500 mt-1">
                  Don't have an account?{' '}
                  <button type="button" onClick={() => switchMode('signup')}
                          className="text-blue-600 font-semibold hover:underline">
                    Create one
                  </button>
                </p>
              </form>
            )}

            {/* ── SIGN UP FORM ── */}
            {mode === 'signup' && (
              <form onSubmit={handleSignUp} className="flex flex-col gap-4">
                <Field
                  id="name" label="Full Name"
                  placeholder="e.g. Satish Boya"
                  icon={Mail}
                  value={suName} onChange={(e) => { setSuName(e.target.value); setSuErrs((p) => ({...p, name: ''})); setGlobalErr(''); }}
                  error={suErrs.name}
                />
                <Field
                  id="new-username" label="Choose a User ID"
                  placeholder="e.g. satish07  (min 3 chars)"
                  icon={User}
                  value={suId} onChange={(e) => { setSuId(e.target.value); setSuErrs((p) => ({...p, id: ''})); setGlobalErr(''); }}
                  error={suErrs.id}
                  hint="This will be your permanent login ID."
                />

                {/* Password + strength */}
                <div>
                  <Field
                    id="new-password" label="Create Password"
                    type={suShow ? 'text' : 'password'}
                    placeholder="Min 6 characters"
                    icon={Lock}
                    value={suPass} onChange={(e) => { setSuPass(e.target.value); setSuErrs((p) => ({...p, pass: ''})); setGlobalErr(''); }}
                    error={suErrs.pass}
                    rightEl={
                      <button type="button" onClick={() => setSuShow(v => !v)}
                              className="text-slate-400 hover:text-blue-500 transition-colors ml-1" aria-label="Toggle password">
                        {suShow ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                      </button>
                    }
                  />
                  <StrengthBar password={suPass} />
                </div>

                <Field
                  id="confirm-password" label="Confirm Password"
                  type={suCShow ? 'text' : 'password'}
                  placeholder="Re-enter your password"
                  icon={Lock}
                  value={suConfirm} onChange={(e) => { setSuConfirm(e.target.value); setSuErrs((p) => ({...p, confirm: ''})); setGlobalErr(''); }}
                  error={suErrs.confirm}
                  rightEl={
                    <button type="button" onClick={() => setSuCShow(v => !v)}
                            className="text-slate-400 hover:text-blue-500 transition-colors ml-1" aria-label="Toggle confirm">
                      {suCShow ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                    </button>
                  }
                />

                {globalErr && <ErrorBanner msg={globalErr} />}
                {success   && <SuccessBanner msg={success} />}

                <SubmitBtn label="Create Account" />

                <p className="text-center text-sm text-slate-500 mt-1">
                  Already have an account?{' '}
                  <button type="button" onClick={() => switchMode('signin')}
                          className="text-blue-600 font-semibold hover:underline">
                    Sign in
                  </button>
                </p>
              </form>
            )}

            {/* Footer */}
            <p className="text-center text-[11px] text-slate-400 mt-6 flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3"/> ScholarLens · ResearchLens AI &amp; ML Platform
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ErrorBanner({ msg }) {
  return (
    <div className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-red-600"
         style={{ background: 'rgba(254,226,226,0.8)', border: '1px solid rgba(252,165,165,0.5)' }}>
      <span>⚠️</span> {msg}
    </div>
  );
}

function SuccessBanner({ msg }) {
  return (
    <div className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-green-700"
         style={{ background: 'rgba(220,252,231,0.9)', border: '1px solid rgba(134,239,172,0.6)' }}>
      <CheckCircle2 className="w-4 h-4 shrink-0"/>{msg}
    </div>
  );
}
