import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Mail,
  Copy,
  Check,
  Radio,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import {
  GithubIcon,
  LinkedinIcon,
  LeetCodeIcon,
  CodeforcesIcon,
  CodechefIcon,
  InstagramIcon,
} from '../common/BrandIcons';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';
import { profileData } from '../../data/profile';
import { socialLinks } from '../../data/socialLinks';
import { sendTransmission } from '../../services/contactService';

export default function TransmitMessage({ soundEffects }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'transmitting' | 'received' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.contact.email);
    setCopied(true);
    if (soundEffects?.playClick) soundEffects.playClick(750);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (soundEffects?.playClick) soundEffects.playClick(600);

    // Client-side Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('TRANSMISSION FAILED — ALL MANDATORY FIELDS REQUIRED');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus('error');
      setErrorMessage('TRANSMISSION FAILED — INVALID EMAIL FORMAT');
      return;
    }

    setStatus('transmitting');
    setErrorMessage('');

    const result = await sendTransmission(formData);

    if (result.success) {
      setStatus('received');
      if (soundEffects?.playTransmissionSuccess) {
        soundEffects.playTransmissionSuccess();
      }
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      setStatus('error');
      setErrorMessage(result.error || 'TRANSMISSION FAILED — PLEASE TRY AGAIN');
    }
  };


  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        tag="TRANSMISSION ARRAY"
        number="10"
        title="TRANSMIT MESSAGE"
        subtitle="Initiate encrypted communication for internships, hackathon collaborations, high-impact engineering, or technical exchanges."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Direct Communication Hub (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <CardTilt className="p-6 sm:p-8 rounded-xl bg-[#09070c]/90 border border-red-950/80 shadow-2xl hud-border">
            <div className="flex items-center gap-2 text-red-500 font-mono text-xs font-bold uppercase tracking-wider mb-4">
              <Radio className="w-4 h-4 animate-pulse" />
              DIRECT FREQUENCY COORDINATES
            </div>

            <h3 className="font-cinzel text-xl font-bold text-white mb-2">
              ESTABLISH CONNECTION
            </h3>
            <p className="text-xs text-slate-400 font-light leading-relaxed mb-6">
              I am actively seeking software engineering internships, research collaborations in AI/ML, and high-energy hackathon sprints.
            </p>

            {/* Email Copy Box */}
            <div className="p-3.5 rounded-lg bg-black/60 border border-red-900/40 flex items-center justify-between gap-2 mb-6">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <Mail className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span className="font-mono text-xs text-white truncate">
                  {profileData.contact.email}
                </span>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-1.5 rounded bg-red-950/60 hover:bg-red-600 text-slate-300 hover:text-white transition-colors"
                title="Copy Email Address"
                aria-label="Copy Email"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Quick Status Pill */}
            <div className="p-3 rounded bg-red-950/20 border border-red-950/60 text-xs font-mono text-slate-300 flex items-center gap-2 mb-6">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{profileData.contact.availability}</span>
            </div>

            {/* Social Grid */}
            <div>
              <span className="block font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-3">
                ARENA CHANNELS:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {socialLinks.filter(s => s.url).map((item) => {
                  let IconComponent = ExternalLink;
                  if (item.id === 'github') IconComponent = GithubIcon;
                  if (item.id === 'linkedin') IconComponent = LinkedinIcon;
                  if (item.id === 'leetcode') IconComponent = LeetCodeIcon;
                  if (item.id === 'codeforces') IconComponent = CodeforcesIcon;
                  if (item.id === 'codechef') IconComponent = CodechefIcon;
                  if (item.id === 'instagram') IconComponent = InstagramIcon;

                  return (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded bg-black/50 border border-slate-800 hover:border-red-500 hover:text-white text-slate-400 text-xs font-mono flex items-center justify-between transition-all"
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <IconComponent className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                        <span>{item.name}</span>
                      </span>
                      <ExternalLink className="w-3 h-3 text-slate-500 flex-shrink-0" />
                    </a>
                  );
                })}
              </div>
            </div>
          </CardTilt>
        </div>

        {/* Right Column: Encrypted Transmission Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-xl bg-[#09070c]/90 border border-slate-800 shadow-2xl relative overflow-hidden">
            
            <h3 className="font-cinzel text-xl font-bold text-white mb-2">
              DISPATCH TRANSMISSION
            </h3>
            <p className="text-xs font-mono text-slate-400 mb-6">
              Send a direct message to Utkarsh Patwa's command inbox.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-slate-400 uppercase tracking-wider mb-1.5">
                    OPERATOR NAME *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name or organization"
                    className="w-full px-3.5 py-2.5 rounded bg-black/60 border border-slate-800 focus:border-red-500 text-white placeholder-slate-600 focus:outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-slate-400 uppercase tracking-wider mb-1.5">
                    RETURN FREQUENCY (EMAIL) *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@domain.com"
                    className="w-full px-3.5 py-2.5 rounded bg-black/60 border border-slate-800 focus:border-red-500 text-white placeholder-slate-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-slate-400 uppercase tracking-wider mb-1.5">
                  TRANSMISSION SUBJECT
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Opportunity / Collaboration / Inquiry"
                  className="w-full px-3.5 py-2.5 rounded bg-black/60 border border-slate-800 focus:border-red-500 text-white placeholder-slate-600 focus:outline-none transition-colors"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-slate-400 uppercase tracking-wider mb-1.5">
                  ENCRYPTED PAYLOAD (MESSAGE) *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your transmission details..."
                  className="w-full px-3.5 py-2.5 rounded bg-black/60 border border-slate-800 focus:border-red-500 text-white placeholder-slate-600 focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Error Alert */}
              {status === 'error' && (
                <div className="p-3 rounded bg-red-950/60 border border-red-500 text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Success Alert */}
              {status === 'received' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded bg-red-950/80 border-2 border-red-500 text-white shadow-[0_0_20px_rgba(229,9,20,0.5)]"
                >
                  <p className="font-bold text-red-400 text-sm mb-1 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-white animate-spin" />
                    TRANSMISSION RECEIVED // FREQUENCY LOCKED
                  </p>
                  <p className="text-xs text-slate-300">
                    Your transmission has been logged into the terminal queue. Utkarsh will respond promptly.
                  </p>
                </motion.div>
              )}

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'transmitting'}
                  className="w-full py-3.5 px-6 rounded bg-gradient-to-r from-red-700 via-red-600 to-red-800 hover:from-red-600 hover:to-red-700 text-white font-cinzel font-bold text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(229,9,20,0.5)] hover:shadow-[0_0_35px_rgba(255,30,39,0.8)] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {status === 'transmitting' ? (
                    <>
                      <Radio className="w-4 h-4 animate-spin" />
                      <span>ENCRYPTING & TRANSMITTING...</span>
                    </>
                  ) : (
                    <>
                      <span>SEND TRANSMISSION</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
