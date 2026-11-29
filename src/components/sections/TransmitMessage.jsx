import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  Copy,
  Check,
  Sparkles,
  AlertCircle,
  ExternalLink,
  MessageSquare,
  ArrowUpRight,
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
import {
  sendTransmission,
  getMailtoUrl,
  getGmailComposeUrl,
  copyTransmissionPayload,
  RECIPIENT_EMAIL,
} from '../../services/contactService';

export default function TransmitMessage({ soundEffects }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'transmitting' | 'received' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [successSource, setSuccessSource] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [isActivationPending, setIsActivationPending] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.contact.email);
    setCopiedEmail(true);
    if (soundEffects?.playClick) soundEffects.playClick(750);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyPayload = async () => {
    const ok = await copyTransmissionPayload(formData);
    if (ok) {
      setCopiedPayload(true);
      if (soundEffects?.playClick) soundEffects.playClick(750);
      setTimeout(() => setCopiedPayload(false), 2200);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (soundEffects?.playClick) soundEffects.playClick(600);

    // Client-side Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('transmitting');
    setErrorMessage('');
    setIsActivationPending(false);

    const result = await sendTransmission(formData);

    if (result.success) {
      setStatus('received');
      setSuccessSource(result.source || 'automated-gateway');
      if (soundEffects?.playTransmissionSuccess) {
        soundEffects.playTransmissionSuccess();
      }
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      setStatus('error');
      setErrorMessage(result.error || 'Failed to deliver message. Please use the instant Gmail button below.');
      if (result.needsActivation) {
        setIsActivationPending(true);
      }
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="GET IN TOUCH"
        number="09"
        title="Contact & Collaboration"
        subtitle="Open for Summer 2025/2026 internships, full-stack projects, and technical discussions."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
        
        {/* Left Column: Direct Contact Details & 1-Click Gmail (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <CardTilt className="p-6 sm:p-8 rounded-2xl bg-[#111111] border border-[#27272A] shadow-xl">
            <h3 className="font-space text-xl font-bold text-white mb-2">
              Let's Connect
            </h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA] font-light leading-relaxed mb-6">
              I am actively seeking software engineering internships, AI/ML research collaborations, and hackathon teams. Have an opportunity or question? Reach out!
            </p>

            {/* Email Copy Box */}
            <div className="p-3.5 rounded-xl bg-[#0A0A0A] border border-[#27272A] flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <Mail className="w-4 h-4 text-[#7C3AED] flex-shrink-0" />
                <span className="font-mono text-xs text-white truncate">
                  {profileData.contact.email}
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <a
                  href={`mailto:${profileData.contact.email}`}
                  className="p-1.5 rounded-lg bg-[#111111] hover:bg-[#7C3AED]/20 border border-[#27272A] hover:border-[#7C3AED] text-slate-300 hover:text-white transition-colors"
                  title="Open default email app"
                  aria-label="Send direct email"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg bg-[#111111] hover:bg-[#7C3AED]/20 border border-[#27272A] hover:border-[#7C3AED] text-slate-300 hover:text-white transition-colors"
                  title="Copy email address"
                  aria-label="Copy email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Instant Pre-Filled Gmail Dispatch Button */}
            <div className="p-4 rounded-xl bg-[#0A0A0A] border border-[#7C3AED]/30 mb-6">
              <span className="block font-mono text-[10px] text-[#06B6D4] uppercase tracking-wider mb-2 font-bold">
                GUARANTEED DIRECT INBOX DISPATCH:
              </span>
              <div className="flex flex-col gap-2">
                <a
                  href={getGmailComposeUrl(formData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3.5 rounded-xl bg-[#EA4335]/15 hover:bg-[#EA4335]/25 border border-[#EA4335]/40 text-white font-mono text-xs font-semibold flex items-center justify-between transition-all"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#EA4335]" />
                    <span>Open in Gmail (Pre-filled)</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#EA4335]" />
                </a>

                <a
                  href={getMailtoUrl(formData)}
                  className="w-full py-2 px-3 rounded-lg bg-[#111111] hover:bg-[#161616] border border-[#27272A] text-slate-300 hover:text-white font-mono text-[11px] flex items-center justify-between transition-colors"
                >
                  <span>Use Default Mail App</span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                </a>
              </div>
            </div>

            {/* Direct Social Channels */}
            <div>
              <span className="block font-mono text-[11px] text-[#A1A1AA] uppercase tracking-wider mb-3">
                Connect on Social Networks:
              </span>
              <div className="flex flex-wrap gap-2">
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
                      className="p-2.5 rounded-xl bg-[#0A0A0A] border border-[#27272A] hover:border-[#7C3AED] hover:text-white text-[#A1A1AA] transition-colors"
                      title={item.name}
                      aria-label={item.name}
                    >
                      <IconComponent className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </CardTilt>
        </div>

        {/* Right Column: Direct Message Form (7 cols) */}
        <div className="lg:col-span-7">
          <CardTilt className="p-6 sm:p-8 rounded-2xl bg-[#111111] border border-[#27272A] shadow-xl">
            <h3 className="font-space text-xl font-bold text-white mb-1 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#8B5CF6]" />
              Send a Direct Message
            </h3>
            <p className="text-xs text-[#A1A1AA] font-light mb-6">
              Fill out the form below to deliver a message straight to Utkarsh's primary inbox.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block font-mono text-xs text-zinc-300">
                    Your Name <span className="text-[#8B5CF6]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Rivera"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#27272A] text-white font-sans text-sm focus:outline-none focus:border-[#7C3AED] transition-colors placeholder:text-zinc-600"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="block font-mono text-xs text-zinc-300">
                    Your Email <span className="text-[#8B5CF6]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#27272A] text-white font-sans text-sm focus:outline-none focus:border-[#7C3AED] transition-colors placeholder:text-zinc-600"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="block font-mono text-xs text-zinc-300">
                  Subject / Topic
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Internship opportunity, project inquiry, etc."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#27272A] text-white font-sans text-sm focus:outline-none focus:border-[#7C3AED] transition-colors placeholder:text-zinc-600"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="block font-mono text-xs text-zinc-300">
                  Message <span className="text-[#8B5CF6]">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about the role, project, or what you'd like to discuss..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#27272A] text-white font-sans text-sm focus:outline-none focus:border-[#7C3AED] transition-colors placeholder:text-zinc-600 resize-none"
                />
              </div>

              {/* Status Feedback Banner */}
              {status === 'received' && (
                <div className="p-4 rounded-xl bg-emerald-950/70 border border-emerald-500/50 text-emerald-200 text-xs font-mono space-y-1">
                  <div className="flex items-center gap-2 font-bold text-emerald-300">
                    <Check className="w-4 h-4" />
                    <span>Message Delivered Successfully!</span>
                  </div>
                  <p className="text-[11px] text-emerald-400 font-sans">
                    Your message has been routed to Utkarsh's inbox ({RECIPIENT_EMAIL}). You'll receive a response promptly!
                  </p>
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 rounded-xl bg-red-950/70 border border-red-500/50 text-red-200 text-xs font-mono space-y-2">
                  <div className="flex items-center gap-2 font-bold text-red-300">
                    <AlertCircle className="w-4 h-4" />
                    <span>Delivery Notice</span>
                  </div>
                  <p className="text-[11px] text-red-300 font-sans">
                    {errorMessage}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={getGmailComposeUrl(formData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-[#EA4335] text-white font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5"
                    >
                      <span>Send via Gmail</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPayload}
                      className="px-3 py-1.5 rounded-lg bg-[#111111] border border-red-500/50 text-white font-mono text-xs inline-flex items-center gap-1.5"
                    >
                      <span>{copiedPayload ? 'Copied!' : 'Copy Form Content'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  type="submit"
                  disabled={status === 'transmitting'}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] hover:from-[#8B5CF6] hover:to-[#7C3AED] text-white font-space font-semibold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(124,58,237,0.4)] disabled:opacity-50 flex items-center gap-2"
                >
                  <Send className={`w-4 h-4 ${status === 'transmitting' ? 'animate-pulse' : ''}`} />
                  <span>{status === 'transmitting' ? 'Sending Message...' : 'Send Message'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyPayload}
                  className="text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                >
                  {copiedPayload ? '✓ Copied' : 'Copy Draft'}
                </button>
              </div>
            </form>
          </CardTilt>
        </div>

      </div>
    </section>
  );
}
