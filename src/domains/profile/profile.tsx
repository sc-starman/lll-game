"use client"

import { useEffect, useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { useTranslations } from "next-intl";
import LanguageSelector from "@/components/ui/LanguageSelector";
import BottomSheet from "@/components/ui/BottomSheet";

type UserStats = {
  total_tickets: number;
  total_rounds_participated: number;
  total_wins: number;
  total_rewards: number;
  referral_count: number;
  referral_rewards: number;
  total_deposits: number;
};

type UserProfile = {
  id: string;
  email: string;
  display_name: string;
  telegram_id: string;
  created_at: string;
  referral_code: string;
  wallet_address: string | null;
};

export default function Profile() {
  const { userProfile, connectionStatus } = useAppStore();
  const t = useTranslations('profile');

  const [stats, setStats] = useState<UserStats>({
    total_tickets: 0,
    total_rounds_participated: 0,
    total_wins: 0,
    total_rewards: 0,
    referral_count: 0,
    referral_rewards: 0,
    total_deposits: 0
  });

  const [profileData, setProfileData] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnectingWallet, setIsConnectingWallet] = useState(false);
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    async function fetchProfileData() {
      try {
        // Fetch profile data
        const profileResponse = await fetch('/api/profile');
        if (profileResponse.ok) {
          const profileData = await profileResponse.json();
          setProfileData(profileData);
        }

        // Fetch stats data
        const statsResponse = await fetch('/api/profile/stats');
        if (statsResponse.ok) {
          const statsData = await statsResponse.json();
          setStats({
            total_tickets: statsData.total_tickets || 0,
            total_rounds_participated: statsData.total_rounds_participated || 0,
            total_wins: statsData.total_wins || 0,
            total_rewards: statsData.total_rewards || 0,
            referral_count: statsData.referral_count || 0,
            referral_rewards: statsData.referral_rewards || 0,
            total_deposits: statsData.total_deposits || 0
          });
        }
      } catch (error) {
        console.error('Error fetching profile data:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProfileData();
  }, []);

  // Connect wallet function
  const connectWallet = async () => {
    setIsConnectingWallet(true);
    try {
      // In a real app, this would connect to a wallet provider like MetaMask
      // For now, we'll simulate a wallet connection
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Update the user's profile with the wallet address
      const walletAddress = "EQCjLUH-9csGLBYTD5jHMNpbPLYZzOWuTkQlxBD9Ih_iBkPL";

      const response = await fetch('/api/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          wallet_address: walletAddress
        }),
      });

      if (response.ok) {
        const updatedProfile = await response.json();
        setProfileData(prev => prev ? { ...prev, wallet_address: walletAddress } : null);
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
    } finally {
      setIsConnectingWallet(false);
    }
  };

  // Generate a referral code based on profile data or user ID
  const referralCode = profileData?.referral_code || userProfile?.userMemo?.replace('L10-', '') || 'LUCKY-8821';

  // Handle contact form submission
  const handleSubmitContactForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!subject.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // In a real implementation, this would send to the API
      // For now, we'll simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1500));

      setSubmitStatus("success");
      setSubject("");
      setMessage("");

      // Close the form after a delay
      setTimeout(() => {
        setIsContactFormOpen(false);
        setSubmitStatus("idle");
      }, 2000);
    } catch (error) {
      console.error('Error sending support message:', error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col w-full max-w-xl mx-auto relative pb-24">
      {/* Profile Header */}
      <section className="flex flex-col items-center pt-4 pb-6 px-4">
        <div className="relative mb-4">
          <div className="size-24 rounded-full bg-cover bg-center ring-4 ring-primary/20 shadow-xl"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB-bliZGESqosM3gwzCdz4Cm1ci22dCN9XJ4hdgupphvZZDOFHvIyUOhJvs-AHjFeecH-dIgQ7eWOYUn1uCdceHHITI_ZAisC-POMhu6mr0KXzGyJxGhlgr48R0B7AuUvJ_CcyEuBEHmoAmJR_4niSGUjchifFQYHal27JjuN5RnuJLH7fkkaIdeYLyFXkKggrrNHgIPTBwjLNw6Zv2nPZSSHMUVc4WJ5k766b95_dIVF4YdaKy7Ru0ZHgPIe5jxp0-vWrjuJjcK90')" }}>
          </div>
          <div className="absolute bottom-1 right-1 size-5 bg-green-500 border-4 border-background-dark rounded-full"></div>
        </div>
        <h2 className="text-2xl font-bold mb-1">@{profileData?.display_name || userProfile?.displayName || "CryptoUser"}</h2>
        {profileData?.wallet_address ? (
          <div className="mt-2 flex flex-col items-center gap-1">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
              <span className="material-symbols-outlined text-[18px] fill-current">check_circle</span>
              <span className="text-xs font-medium">{t('walletAddress')}</span>
            </div>
            <p className="text-xs text-slate-500 font-mono mt-1 max-w-[200px] truncate">{profileData.wallet_address}</p>
          </div>
        ) : (
          <button
            onClick={connectWallet}
            disabled={isConnectingWallet}
            className="mt-2 flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
            {isConnectingWallet ? (
              <>
                <span className="size-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                <span className="text-sm font-medium">Connecting...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[18px]">account_balance_wallet</span>
                <span className="text-sm font-medium">{t('fundWallet')}</span>
              </>
            )}
          </button>
        )}
      </section>

      {/* Stats Section */}
      <section className="px-4 mb-6">
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 px-1">{t('statistics')}</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-panel p-4 rounded-xl flex flex-col gap-1 hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-primary text-xl">history</span>
              <span className="text-sm text-slate-400 font-medium">{t('roundsParticipated')}</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.total_rounds_participated}</p>
          </div>
          <div className="glass-panel p-4 rounded-xl flex flex-col gap-1 hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-primary text-xl">confirmation_number</span>
              <span className="text-sm text-slate-400 font-medium">{t('totalTickets')}</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.total_tickets}</p>
          </div>
          <div className="glass-panel p-4 rounded-xl flex flex-col gap-1 hover:bg-white/5 transition-colors relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-primary/20 blur-2xl rounded-full"></div>
            <div className="flex items-center gap-2 mb-1 relative z-10">
              <span className="material-symbols-outlined text-yellow-400 text-xl">trophy</span>
              <span className="text-sm text-slate-400 font-medium">{t('totalRewards')}</span>
            </div>
            <p className="text-2xl font-bold text-white relative z-10">{stats.total_rewards}</p>
          </div>
          <div className="glass-panel p-4 rounded-xl flex flex-col gap-1 hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-primary text-xl">star</span>
              <span className="text-sm text-slate-400 font-medium">{t('wins')}</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.total_wins}</p>
          </div>
        </div>
      </section>

      {/* Referral Section */}
      <section className="px-4 mb-6">
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 px-1">{t('referralProgram')}</h3>
        <div className="glass-panel rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl -z-10 rounded-full pointer-events-none"></div>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-lg font-bold text-white">{t('inviteFriends')}</p>
                <p className="text-sm text-slate-400">{t('referralDescription')}</p>
              </div>
              <div className="text-center bg-black/20 rounded-lg px-3 py-1">
                <p className="text-xs text-slate-400">{t('referralsCount')}</p>
                <p className="text-lg font-bold text-primary">{stats.referral_count}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-black/30 border border-white/5 rounded-xl p-1 pr-2">
              <div className="flex-1 px-3 py-2 text-white font-mono font-medium tracking-wide">
                {referralCode}
              </div>
              <button
                onClick={() => navigator.clipboard.writeText(referralCode)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-primary transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">content_copy</span>
              </button>
            </div>
            <button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
              <span className="material-symbols-outlined">ios_share</span>
              {t('shareReferralCode')}
            </button>
          </div>
        </div>
      </section>

      {/* Settings Section */}
      <section className="px-4 mb-4">
        <div className="glass-panel rounded-xl overflow-hidden divide-y divide-white/5">
          <LanguageSelector label={t('language')} />
          <button
            onClick={() => setIsContactFormOpen(true)}
            className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary text-[20px]">headset_mic</span>
              </div>
              <span className="text-sm font-medium text-slate-200">{t('contactSupport')}</span>
            </div>
            <span className="material-symbols-outlined text-slate-600 text-[20px]">expand_more</span>
          </button>
          <a
            href="https://lucky10.io/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary text-[20px]">description</span>
              </div>
              <span className="text-sm font-medium text-slate-200">{t('termsOfService')}</span>
            </div>
            <div className="flex items-center gap-1">
              {/* <span className="text-xs text-slate-500">lucky10.io/terms</span> */}
              <span className="material-symbols-outlined text-slate-600 text-[20px]">open_in_new</span>
            </div>
          </a>
          <a
            href="https://lucky10.io/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary text-[20px]">security</span>
              </div>
              <span className="text-sm font-medium text-slate-200">{t('privacyPolicy')}</span>
            </div>
            <div className="flex items-center gap-1">
              {/* <span className="text-xs text-slate-500">lucky10.io/privacy</span> */}
              <span className="material-symbols-outlined text-slate-600 text-[20px]">open_in_new</span>
            </div>
          </a>

        </div>
        <div className="mt-6 text-center">
          <p className="text-xs text-slate-600">Version 1.2.0 • Build 8421</p>
        </div>
      </section>

      {/* Contact Support Form */}
      <BottomSheet
        isOpen={isContactFormOpen}
        onClose={() => setIsContactFormOpen(false)}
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
          <form onSubmit={handleSubmitContactForm} className="flex flex-col gap-4">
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
                placeholder={t('subjectPlaceholder') || "Enter subject"}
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
                placeholder={t('messagePlaceholder') || "Enter your message"}
                required
              />
            </div>

            {submitStatus === "error" && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm">
                {t('errorSendingMessage') || "Error sending message. Please try again."}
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
                  <span>{t('sending') || "Sending..."}</span>
                </>
              ) : (
                <>{t('sendMessage') || "Send Message"}</>
              )}
            </button>
          </form>
        )}
      </BottomSheet>
    </div>
  );
}