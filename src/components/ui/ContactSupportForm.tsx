"use client";

import { useState } from "react";
import BottomSheet from "./BottomSheet";
import { useTranslations } from "next-intl";

interface ContactSupportFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactSupportForm({ isOpen, onClose }: ContactSupportFormProps) {
  const t = useTranslations('profile');
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!subject.trim() || !message.trim()) return;
    
    setIsSubmitting(true);
    setSubmitStatus("idle");
    
    try {
      const response = await fetch('/api/support', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ subject, message }),
      });
      
      if (response.ok) {
        setSubmitStatus("success");
        setSubject("");
        setMessage("");
        
        // Close the form after a delay
        setTimeout(() => {
          onClose();
          setSubmitStatus("idle");
        }, 2000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error('Error sending support message:', error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <BottomSheet 
      isOpen={isOpen} 
      onClose={onClose}
      title={t('contactSupport')}
    >
      {submitStatus === "success" ? (
        <div className="py-6 flex flex-col items-center justify-center">
          <div className="size-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-green-500 text-3xl">check_circle</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">{t('messageSent')}</h3>
          <p className="text-slate-400 text-center">{t('supportWillContactYou')}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-slate-400 mb-1">
              {t('subject')}
            </label>
            <input
              id="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder={t('subjectPlaceholder')}
              required
            />
          </div>
          
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-1">
              {t('message')}
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[120px]"
              placeholder={t('messagePlaceholder')}
              required
            />
          </div>
          
          {submitStatus === "error" && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm">
              {t('errorSendingMessage')}
            </div>
          )}
          
          <button
            type="submit"
            disabled={isSubmitting || !subject.trim() || !message.trim()}
            className="mt-2 w-full bg-primary hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all"
          >
            {isSubmitting ? (
              <>
                <span className="size-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                <span>{t('sending')}</span>
              </>
            ) : (
              <>{t('sendMessage')}</>
            )}
          </button>
        </form>
      )}
    </BottomSheet>
  );
}
