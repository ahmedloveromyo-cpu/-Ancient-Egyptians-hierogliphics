import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, Eye, EyeOff, User, Sparkles, Check, AlertCircle } from 'lucide-react';
import { playButtonSound, playSuccessSound, playFailureSound } from '../utils/audio';

// Available Scribe Avatars in ancient Egyptian hieroglyphic theme
export const SCRIBE_AVATARS = [
  { glyph: '𓁶', name: 'Imperial Scribe' },
  { glyph: '𓆣', name: 'Ascending Scarab' },
  { glyph: '𓃠', name: 'Bastet kitten' },
  { glyph: '𓅓', name: 'Golden Owl' },
  { glyph: '𓁐', name: 'Court Princess' },
  { glyph: '𓆗', name: 'Nile Cobra' },
];

interface UserSession {
  username: string;
  email: string;
  avatar: string; // Glyph structure
}

interface AuthModalProps {
  onClose: () => void;
  onAuthSuccess: (user: UserSession) => void;
  isSoundEnabled: boolean;
}

export default function AuthModal({ onClose, onAuthSuccess, isSoundEnabled }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [selectedAvatar, setSelectedAvatar] = useState('𓁶');
  const [showPassword, setShowPassword] = useState(false);
  const [isConnectingGoogle, setIsConnectingGoogle] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});

  const handleToggleMode = () => {
    if (isSoundEnabled) playButtonSound();
    setIsSignUp(prev => !prev);
    setErrorMessage(null);
    setValidationErrors({});
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setUsername('');
  };

  // Safe email test
  const isValidEmail = (val: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const validateForm = (): boolean => {
    const errors: { [key: string]: string } = {};
    
    if (!email) {
      errors.email = 'Sacred scroll requires an Email address.';
    } else if (!isValidEmail(email)) {
      errors.email = 'Your Email address is missing a divine form.';
    }

    if (!password) {
      errors.password = 'A Password must protect your papyrus.';
    } else if (password.length < 5) {
      errors.password = 'Password must exceed 4 characters of power.';
    }

    if (isSignUp) {
      if (!username) {
        errors.username = 'Please choose a scribe name.';
      } else if (username.length < 3) {
        errors.username = 'Scribe name must be at least 3 characters.';
      }
      if (password !== confirmPassword) {
        errors.confirmPassword = 'The passwords do not align in the scales.';
      }
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit Handler for Email/Password Forms
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!validateForm()) {
      if (isSoundEnabled) playFailureSound();
      return;
    }

    // Success Simulation with Local Database updates
    if (isSignUp) {
      // Sign Up: save into registered users roster
      const existingUsersRaw = localStorage.getItem('scribe_registered_users');
      const usersList = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];

      const userExists = usersList.some((u: any) => u.email.toLowerCase() === email.toLowerCase());
      if (userExists) {
        setErrorMessage('This Scribe Email is already logged within our papyrus registry.');
        if (isSoundEnabled) playFailureSound();
        return;
      }

      const newUser = {
        username,
        email,
        password,
        avatar: selectedAvatar,
      };

      usersList.push(newUser);
      localStorage.setItem('scribe_registered_users', JSON.stringify(usersList));
    } else {
      // Sign In verification
      const existingUsersRaw = localStorage.getItem('scribe_registered_users');
      const usersList = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];

      // Check if user matches details, or simulate a default admin entry
      const foundUser = usersList.find(
        (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (!foundUser) {
        setErrorMessage('Invalid scribal credentials. Check your email or keycode.');
        if (isSoundEnabled) playFailureSound();
        return;
      }

      // Populate form
      onAuthSuccess({
        username: foundUser.username,
        email: foundUser.email,
        avatar: foundUser.avatar,
      });
      return;
    }

    // Direct successful login for Sign Up
    if (isSoundEnabled) playSuccessSound();
    
    onAuthSuccess({
      username: username || 'Apprentice Scribe',
      email,
      avatar: selectedAvatar,
    });
  };

  // Google Authentication simulation (Realistic loading state and toast success)
  const handleGoogleSignIn = () => {
    if (isSoundEnabled) playButtonSound();
    setIsConnectingGoogle(true);
    setErrorMessage(null);

    setTimeout(() => {
      setIsConnectingGoogle(false);
      if (isSoundEnabled) playSuccessSound();
      
      const randomNames = ['Horus_99', 'Nefertari_Scribe', 'HieroglyphChamp', 'Ra_Sunseeker', 'Scribe_Of_Nile'];
      const randomAvatars = ['𓆣', '𓃠', '𓅓', '𓁐', '𓁶', '𓆗'];
      
      const chosenName = randomNames[Math.floor(Math.random() * randomNames.length)];
      const chosenAvatar = randomAvatars[Math.floor(Math.random() * randomAvatars.length)];

      onAuthSuccess({
        username: chosenName,
        email: `${chosenName.toLowerCase()}@gmail.com`,
        avatar: chosenAvatar,
      });
    }, 1500); // 1.5 seconds high-fidelity spin
  };

  return (
    <div id="auth-modal-overlay" className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
      {/* Background click to dismiss safely */}
      <div className="absolute inset-0" onClick={onClose} />

      <motion.div
        id="auth-modal-content"
        className="w-full max-w-md glass-papyrus-panel border-4 border-[#C5A02B]/65 rounded-[36px] shadow-2xl relative overflow-hidden z-10 p-6 md:p-8"
        initial={{ scale: 0.9, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
      >
        {/* Absolute top decorative eye symbol */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#C5A02B]/10 hover:bg-[#C5A02B]/15 text-[#103064] text-xs px-4 py-1.5 rounded-b-2xl font-mono tracking-widest border-x border-b border-[#C5A02B]/30 select-none">
          𓂀 INITIATION CHAMBER 𓂀
        </div>

        {/* Close Button banner */}
        <button
          id="close-auth-button"
          onClick={() => {
            if (isSoundEnabled) playButtonSound();
            onClose();
          }}
          className="absolute right-4 top-4 p-2 text-stone-400 hover:text-[#103064] hover:bg-stone-100/60 rounded-full transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title adapted to the Ancient aesthetic */}
        <div className="text-center mt-5 mb-6">
          <h3 className="font-serif font-black text-2xl text-[#103064] tracking-tight">
            {isSignUp ? 'Enroll as Scribe' : 'Enter Scriptorium'}
          </h3>
          <p className="text-xs text-stone-500 mt-1 uppercase tracking-widest font-mono">
            {isSignUp ? 'Secure your daily lessons on the court' : 'Log in to sync your royal accomplishments'}
          </p>
        </div>

        {/* Google Authentication Section */}
        <div className="mb-5">
          <button
            type="button"
            disabled={isConnectingGoogle}
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white hover:bg-stone-50 border-2 border-[#EADFC9] active:border-stone-300 rounded-2xl shadow-sm font-semibold text-xs text-stone-600 transition-all active:scale-[0.98] cursor-pointer"
          >
            {isConnectingGoogle ? (
              <div className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-amber-500" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">Connecting to Google...</span>
              </div>
            ) : (
              <>
                {/* Official standard G-Logo formatted to UI layout */}
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.245-3.123C18.252 1.916 15.5 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.743-.08-1.3-.176-1.857H12.24z"
                  />
                </svg>
                <span className="font-serif text-[#103064] tracking-wide">Continue with Google Account</span>
              </>
            )}
          </button>
        </div>

        {/* Divider separator */}
        <div className="relative flex py-2 items-center mb-5">
          <div className="flex-grow border-t border-[#EADFC9]/70" />
          <span className="flex-shrink mx-4 text-[9px] font-mono text-stone-400 uppercase tracking-widest">or scribe key</span>
          <div className="flex-grow border-t border-[#EADFC9]/70" />
        </div>

        {/* Traditional Credentials Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Sign Up Avatar Carousel Picker */}
          {isSignUp && (
            <div className="p-3 bg-amber-50/40 border border-[#EADFC9] rounded-2xl">
              <label className="block text-[9px] font-mono uppercase text-[#C5A02B] tracking-wider mb-2 font-bold text-center">
                Select Scriptorium Portrait Archetype
              </label>
              
              <div className="grid grid-cols-6 gap-2">
                {SCRIBE_AVATARS.map(item => (
                  <button
                    key={item.glyph}
                    type="button"
                    onClick={() => {
                      if (isSoundEnabled) playButtonSound();
                      setSelectedAvatar(item.glyph);
                    }}
                    className={`h-10 w-full rounded-xl flex items-center justify-center text-xl select-none transition-all cursor-pointer relative border ${
                      selectedAvatar === item.glyph
                        ? 'bg-[#103064] border-[#C5A02B] text-white shadow-md'
                        : 'bg-white hover:bg-stone-50 text-stone-600 border-stone-200'
                    }`}
                    title={item.name}
                  >
                    <span>{item.glyph}</span>
                    {selectedAvatar === item.glyph && (
                      <span className="absolute -bottom-1 -right-1 bg-[#C5A02B] text-white p-0.5 rounded-full">
                        <Check className="w-1.5 h-1.5 stroke-[4]" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Username (Sign Up Only) */}
          {isSignUp && (
            <div className="relative">
              <input
                type="text"
                id="username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className={`peer w-full px-4 pt-5 pb-1.5 text-xs text-stone-800 bg-white/70 border-2 rounded-2xl focus:border-[#103064] focus:outline-none placeholder-transparent transition-all ${
                  validationErrors.username ? 'border-red-300' : 'border-[#EADFC9]'
                }`}
                placeholder="Scribe Profile Name"
              />
              <label className="absolute left-4 top-1.5 text-[8px] text-stone-400 font-serif uppercase tracking-widest transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-focus:top-1.5 peer-focus:text-[8px] peer-focus:text-[#103064] pointer-events-none">
                Scribe Profile Name
              </label>
              {validationErrors.username && (
                <p className="text-[9px] text-red-500 font-medium px-2 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-2.5 h-2.5" />
                  {validationErrors.username}
                </p>
              )}
            </div>
          )}

          {/* Email Address */}
          <div className="relative">
            <input
              type="text"
              id="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={`peer w-full px-4 pt-5 pb-1.5 text-xs text-stone-800 bg-white/70 border-2 rounded-2xl focus:border-[#103064] focus:outline-none placeholder-transparent transition-all ${
                validationErrors.email ? 'border-red-300' : 'border-[#EADFC9]'
              }`}
              placeholder="Email / Scribe Name"
            />
            <label className="absolute left-4 top-1.5 text-[8px] text-stone-400 font-serif uppercase tracking-widest transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-focus:top-1.5 peer-focus:text-[8px] peer-focus:text-[#103064] pointer-events-none">
              Email Address
            </label>
            {validationErrors.email && (
              <p className="text-[9px] text-red-500 font-medium px-2 mt-1 flex items-center gap-1">
                <AlertCircle className="w-2.5 h-2.5" />
                {validationErrors.email}
              </p>
            )}
          </div>

          {/* Password (With Visibility Eye Toggle) */}
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={`peer w-full px-4 pt-5 pb-1.5 text-xs text-stone-800 bg-white/70 border-2 rounded-2xl focus:border-[#103064] focus:outline-none placeholder-transparent transition-all pr-12 ${
                validationErrors.password ? 'border-red-300' : 'border-[#EADFC9]'
              }`}
              placeholder="Secret Password"
            />
            <label className="absolute left-4 top-1.5 text-[8px] text-stone-400 font-serif uppercase tracking-widest transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-focus:top-1.5 peer-focus:text-[8px] peer-focus:text-[#103064] pointer-events-none">
              Secret Key Password
            </label>
            
            <button
              type="button"
              onClick={() => {
                if (isSoundEnabled) playButtonSound();
                setShowPassword(prev => !prev);
              }}
              className="absolute right-3.5 top-3.5 text-stone-400 hover:text-[#103064] p-1.5 rounded-lg active:scale-95 transition-all text-stone-400 hover:bg-stone-50 cursor-pointer"
              title={showPassword ? 'Hide Secret Password' : 'Show Secret Password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            {validationErrors.password && (
              <p className="text-[9px] text-red-500 font-medium px-2 mt-1 flex items-center gap-1">
                <AlertCircle className="w-2.5 h-2.5" />
                {validationErrors.password}
              </p>
            )}
          </div>

          {/* Confirm Password (Sign Up Only) */}
          {isSignUp && (
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="confirmPassword"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                className={`peer w-full px-4 pt-5 pb-1.5 text-xs text-stone-800 bg-white/70 border-2 rounded-2xl focus:border-[#103064] focus:outline-none placeholder-transparent transition-all pr-12 ${
                  validationErrors.confirmPassword ? 'border-red-300' : 'border-[#EADFC9]'
                }`}
                placeholder="Confirm Secret Password"
              />
              <label className="absolute left-4 top-1.5 text-[8px] text-stone-400 font-serif uppercase tracking-widest transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-focus:top-1.5 peer-focus:text-[8px] peer-focus:text-[#103064] pointer-events-none">
                Recheck Key Password
              </label>
              {validationErrors.confirmPassword && (
                <p className="text-[9px] text-red-500 font-medium px-2 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-2.5 h-2.5" />
                  {validationErrors.confirmPassword}
                </p>
              )}
            </div>
          )}

          {/* Global error responses */}
          {errorMessage && (
            <div className="p-3 bg-red-50/70 border border-red-200 text-red-700 text-xs rounded-2xl leading-relaxed flex items-start gap-2 animate-shake">
              <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Scribe Proceed button */}
          <button
            type="submit"
            className="w-full mt-2 py-3.5 bg-gradient-to-r from-[#103064] to-[#1E4D8A] hover:from-[#1A4582] hover:to-[#225BA3] text-white rounded-2xl font-serif text-sm font-bold tracking-wider shadow-md border border-[#C5A02B]/80 transition-all active:scale-[0.98] transform flex items-center justify-center gap-2 hover:shadow-lg hover:border-[#C5A02B] cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#F1C40F]" />
            <span>{isSignUp ? 'Inscribe & Embark' : 'Unlock Scriptorium'}</span>
          </button>
        </form>

        {/* Toggle Mode footer banner */}
        <div className="text-center mt-6 pt-4 border-t border-[#EADFC9]/50">
          <p className="text-xs text-stone-500">
            {isSignUp ? 'Already a registered scholar?' : 'First time studying the hieroglyphs?'}
          </p>
          <button
            type="button"
            onClick={handleToggleMode}
            className="text-xs font-serif font-black underline text-[#103064] hover:text-[#C5A02B] transition-colors mt-1 cursor-pointer"
          >
            {isSignUp ? 'Log in with existing key' : 'Enroll and enlist new profile page'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
