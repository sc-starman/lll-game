"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

// Define the language context type
export type LanguageContextType = {
  currentLocale: string;
  changeLocale: (locale: string) => Promise<void>;
  isLoading: boolean;
};

// Create the context with default values
export const LanguageContext = createContext<LanguageContextType>({
  currentLocale: "en",
  changeLocale: async () => {},
  isLoading: false,
});

// Custom hook to use the language context
export const useLanguage = () => useContext(LanguageContext);

// Props for the language provider
type LanguageProviderProps = {
  children: ReactNode;
};

// Import all locale files dynamically
export async function loadMessages(locale: string) {
  try {
    // Load the locale file
    const messages = await import(`../../public/locales/${locale}.json`);
    return messages.default || messages;
  } catch (error) {
    console.error(`Error loading messages for locale ${locale}:`, error);
    // Fallback to English if the requested locale is not available
    if (locale !== "en") {
      return loadMessages("en");
    }
    // Return empty object if even English fails
    return {};
  }
}

// Language provider component
export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [currentLocale, setCurrentLocale] = useState("en");
  const [isLoading, setIsLoading] = useState(true);

  // Initialize the language from localStorage on component mount
  useEffect(() => {
    const savedLocale = localStorage.getItem("preferred-locale") || "en";
    setCurrentLocale(savedLocale);
    setIsLoading(false);
  }, []);

  // Function to change the locale
  const changeLocale = async (locale: string) => {
    setIsLoading(true);
    try {
      // Save the locale preference to localStorage
      localStorage.setItem("preferred-locale", locale);
      
      // Update the current locale state
      setCurrentLocale(locale);
      
      // Reload the page to apply the new locale
      // This is a simple approach; in a more sophisticated app,
      // you might want to update the translations without a page reload
      window.location.reload();
    } catch (error) {
      console.error("Error changing locale:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LanguageContext.Provider value={{ currentLocale, changeLocale, isLoading }}>
      {children}
    </LanguageContext.Provider>
  );
};
