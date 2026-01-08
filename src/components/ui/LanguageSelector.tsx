"use client";

import { useState } from "react";
import BottomSheet from "./BottomSheet";
import { useLanguage } from "@/contexts/LanguageContext";

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

const languages: Language[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧" },
  { code: "fa", name: "Persian", nativeName: "فارسی", flag: "🇮🇷" },
  { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇸🇦" },
  { code: "ru", name: "Russian", nativeName: "Русский", flag: "🇷🇺" },
  { code: "tr", name: "Turkish", nativeName: "Türkçe", flag: "🇹🇷" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳" },
  { code: "ur", name: "Urdu", nativeName: "اردو", flag: "🇵🇰" },
  { code: "pt", name: "Portuguese", nativeName: "Português", flag: "🇵🇹" },
  { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia", flag: "🇮🇩" },
];

interface LanguageSelectorProps {
  label: string;
}

export default function LanguageSelector({ label }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { currentLocale, changeLocale } = useLanguage();

  const selectedLanguage = languages.find((lang) => lang.code === currentLocale) || languages[0];

  const handleSelectLanguage = (langCode: string) => {
    changeLocale(langCode);
    setIsOpen(false);
  };

  return (
    <>
      <div 
        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors group cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <span className="material-symbols-outlined text-slate-400 group-hover:text-primary text-[20px]">language</span>
          </div>
          <span className="text-sm font-medium text-slate-200">{label}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xl">{selectedLanguage.flag}</span>
            <span className="text-sm text-slate-400">{selectedLanguage.name}</span>
          </div>
          <span className="material-symbols-outlined text-slate-600 text-[20px]">expand_more</span>
        </div>
      </div>

      <BottomSheet 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="Select Language"
      >
        <div className="grid grid-cols-1 gap-2">
          {languages.map((language) => (
            <button
              key={language.code}
              className={`flex items-center justify-between p-4 rounded-xl ${
                currentLocale === language.code 
                  ? "bg-primary/20 border border-primary/30" 
                  : "bg-white/5 hover:bg-white/10"
              } transition-colors`}
              onClick={() => handleSelectLanguage(language.code)}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{language.flag}</span>
                <div className="flex flex-col items-start">
                  <span className="text-sm font-medium text-white">{language.name}</span>
                  <span className="text-xs text-slate-400">{language.nativeName}</span>
                </div>
              </div>
              {currentLocale === language.code && (
                <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
              )}
            </button>
          ))}
        </div>
      </BottomSheet>
    </>
  );
}
