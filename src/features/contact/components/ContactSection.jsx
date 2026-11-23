import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sound } from '@/utils/audio';
import WordReveal from '@/components/WordReveal';
import { useCMS } from '@/features/cms';

const ContactSection = () => {
  const cms = useCMS();
  const profile = cms.profile || {};
  const email = profile.email || 'harrydesigns99@gmail.com';
  const phone = profile.phone || '+91 86101 74188';
  const cleanPhone = phone.replace(/[^0-9]/g, '') || '918610174188';
  const name = profile.name || 'Hariharan S';
  const location = profile.location || 'Chennai, India • Practicing Globally';

  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopyEmail = () => {
    sound.playPop();
    navigator.clipboard.writeText(email);
    showToast(`Copied to clipboard: ${email}`);
    setTimeout(() => {
      window.location.href = `mailto:${email}`;
    }, 600);
  };

  const handleWhatsApp = () => {
    sound.playClick();
    window.open(`https://wa.me/${cleanPhone}?text=Hi%20${encodeURIComponent(name.split(' ')[0])},%20I%20would%20like%20to%20discuss%20a%20design%20project.`, '_blank');
  };

  const handleLinkedIn = () => {
    sound.playClick();
    window.open('https://www.linkedin.com/in/hariharan-s-design/', '_blank');
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#7a161c] text-[#f5f4f0] bg-dot-grid-cream py-20 sm:py-32 md:py-36 px-4 sm:px-6 lg:px-8 overflow-hidden select-none"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#FC7A69] font-semibold block mb-2">
            ✦ GET IN TOUCH
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-[-0.03em] text-[#f5f4f0] leading-[1.12]">
            <WordReveal text="Let's build something durable." />
          </h2>
        </div>

        {/* Contact Table Rows matching shriyap.com */}
        <div className="divide-y divide-white/20 border-y border-white/20">
          {/* Row 1: Email */}
          <div
            onClick={handleCopyEmail}
            data-cursor="COPY EMAIL 📋"
            className="group py-8 sm:py-10 flex items-center justify-between cursor-pointer transition-all duration-300 hover:px-4"
          >
            <span className="font-serif text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#f5f4f0] group-hover:text-white transition-colors">
              Drop me a direct <strong className="font-normal italic underline decoration-[#FC7A69] underline-offset-8">email</strong>
            </span>
            <span className="flex items-center gap-2 text-sm sm:text-base font-mono uppercase tracking-wider text-[#f5f4f0]/75 group-hover:text-white">
              <span className="hidden sm:inline">Copy &amp; write</span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </div>

          {/* Row 2: WhatsApp / Call */}
          <div
            onClick={handleWhatsApp}
            data-cursor="CHAT ON WHATSAPP ↗"
            className="group py-8 sm:py-10 flex items-center justify-between cursor-pointer transition-all duration-300 hover:px-4"
          >
            <span className="font-serif text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#f5f4f0] group-hover:text-white transition-colors">
              Direct <strong className="font-normal italic underline decoration-[#FC7A69] underline-offset-8">WhatsApp / call</strong>
            </span>
            <span className="flex items-center gap-2 text-sm sm:text-base font-mono uppercase tracking-wider text-[#f5f4f0]/75 group-hover:text-white">
              <span className="hidden sm:inline">{phone}</span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </div>

          {/* Row 3: LinkedIn */}
          <div
            onClick={handleLinkedIn}
            data-cursor="OPEN LINKEDIN ↗"
            className="group py-8 sm:py-10 flex items-center justify-between cursor-pointer transition-all duration-300 hover:px-4"
          >
            <span className="font-serif text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#f5f4f0] group-hover:text-white transition-colors">
              Connect on <strong className="font-normal italic underline decoration-[#FC7A69] underline-offset-8">LinkedIn</strong>
            </span>
            <span className="flex items-center gap-2 text-sm sm:text-base font-mono uppercase tracking-wider text-[#f5f4f0]/75 group-hover:text-white">
              <span className="hidden sm:inline">Professional profile</span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </div>
        </div>

        {/* Studio Location & Availability Footer */}
        <div className="mt-14 sm:mt-16 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#f5f4f0]/70">
          <p>© {new Date().getFullYear()} {name} • Harry Designs. All rights reserved.</p>
          <p>Based in {location}</p>
        </div>
      </div>

      {/* Floating Copy Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-8 inset-x-0 mx-auto w-max px-6 py-3 rounded-full bg-[#1e1e20] text-white font-mono text-xs shadow-2xl z-50 border border-white/20 flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[#FC7A69] animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ContactSection;
