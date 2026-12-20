import {useEffect, useState, FormEvent} from 'react';
import {X, Eye, EyeOff, AlertCircle, CheckCircle2} from 'lucide-react';
import type {AuthUser} from './TopBar';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'signup';
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
}

export function AuthModal({isOpen, initialMode, onClose, onSuccess}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setError(null);
    setSubmittedMessage(null);
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    const trimmedName = name.trim();

    if (mode === 'signup' && trimmedName.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    const derivedName =
      mode === 'signup'
        ? trimmedName
        : trimmedEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    setSubmittedMessage(
      mode === 'signup'
        ? 'Account created locally. Signing you in...'
        : 'Welcome back. Signing you in...'
    );

    window.setTimeout(() => {
      onSuccess({name: derivedName, email: trimmedEmail, downloadAccess: false});
      setPassword('');
      onClose();
    }, 550);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141413]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#f8f8f6] border border-[#dcdcd5] rounded-lg shadow-xl p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign in dialog"
          className="absolute top-4 right-4 w-8 h-8 inline-flex items-center justify-center text-[#595954] hover:text-[#141413] hover:bg-[#efefe9] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1b4dff]"
        >
          <X className="w-4 h-4" />
        </button>

        <h2
          id="auth-modal-title"
          className="text-xl font-semibold tracking-tight text-[#0a0e1a] pr-8"
        >
          {mode === 'login' ? 'Log in to Xtensor' : 'Create your account'}
        </h2>
        <p className="mt-1.5 text-sm text-[#595954]">
          {mode === 'login'
            ? 'Manage active virtual environments, access keys, and usage history.'
            : 'Launch virtual compute environments built for model hosting and training.'}
        </p>

        {/* Mode switch tabs */}
        <div
          className="mt-6 grid grid-cols-2 gap-1 p-1 bg-[#efefe9] rounded-md"
          role="tablist"
          aria-label="Account mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`h-8 text-xs font-medium rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1b4dff] ${
              mode === 'login'
                ? 'bg-white text-[#141413] shadow-sm'
                : 'text-[#595954] hover:text-[#141413]'
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            onClick={() => {
              setMode('signup');
              setError(null);
            }}
            className={`h-8 text-xs font-medium rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1b4dff] ${
              mode === 'signup'
                ? 'bg-white text-[#141413] shadow-sm'
                : 'text-[#595954] hover:text-[#141413]'
            }`}
          >
            Sign up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="block text-xs font-medium text-[#141413] mb-1.5">
                Full name
              </label>
              <input
                id="auth-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Clara Lindholm"
                className="w-full h-11 sm:h-10 px-3 text-base sm:text-sm bg-white border border-[#dcdcd5] rounded-md text-[#141413] placeholder:text-[#8c8c84] focus:outline-none focus:border-[#1b4dff] focus:ring-1 focus:ring-[#1b4dff]"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-medium text-[#141413] mb-1.5">
              Work email
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full h-11 sm:h-10 px-3 text-base sm:text-sm bg-white border border-[#dcdcd5] rounded-md text-[#141413] placeholder:text-[#8c8c84] focus:outline-none focus:border-[#1b4dff] focus:ring-1 focus:ring-[#1b4dff]"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="block text-xs font-medium text-[#141413] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full h-11 sm:h-10 pl-3 pr-10 text-base sm:text-sm bg-white border border-[#dcdcd5] rounded-md text-[#141413] placeholder:text-[#8c8c84] focus:outline-none focus:border-[#1b4dff] focus:ring-1 focus:ring-[#1b4dff]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-[#595954] hover:text-[#141413] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 text-xs text-[#a1261a] bg-[#fcecea] border border-[#f2c8c3] rounded-md px-3 py-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {submittedMessage && (
            <div
              role="status"
              className="flex items-start gap-2 text-xs text-[#154c33] bg-[#e9f5ee] border border-[#b9dfc9] rounded-md px-3 py-2.5"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{submittedMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={Boolean(submittedMessage)}
            className="w-full h-10 text-sm font-semibold text-white bg-[#141413] hover:bg-[#1b4dff] disabled:opacity-60 rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1b4dff] focus-visible:outline-offset-2"
          >
            {mode === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>

        <p className="mt-4 text-xs text-center text-[#595954]">
          Session preferences are stored locally in your browser.
        </p>
      </div>
    </div>
  );
}
