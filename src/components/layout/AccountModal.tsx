import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { User, X } from 'lucide-react';
import { toast } from 'sonner';
import { useAccount } from '../../context/AccountContext';
import { Button } from '../common/Button';

export function AccountModal() {
  const { isOpen, closeAccount, sankalpaProfile, updateSankalpaProfile } =
    useAccount();
  const [devoteeName, setDevoteeName] = useState(sankalpaProfile.devoteeName);
  const [birthStar, setBirthStar] = useState(sankalpaProfile.birthStar);
  const [email, setEmail] = useState(sankalpaProfile.email);

  useEffect(() => {
    if (isOpen) {
      setDevoteeName(sankalpaProfile.devoteeName);
      setBirthStar(sankalpaProfile.birthStar);
      setEmail(sankalpaProfile.email);
    }
  }, [isOpen, sankalpaProfile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSankalpaProfile({
      devoteeName: devoteeName.trim(),
      birthStar: birthStar.trim(),
      email: email.trim(),
    });
    toast.success('Sankalpa profile saved for this session.');
    closeAccount();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAccount}
            className="absolute inset-0 bg-[#0D4A58]/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="My Account and Sankalpa details"
            className="relative w-full max-w-md rounded-xl bg-[#FFF8EA] dark:bg-[#135B6B] border border-[#DEC07D] dark:border-[#E5B95E]/35 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5C98E] dark:border-[#E5B95E]/25">
              <div className="flex items-center gap-2.5">
                <User className="h-5 w-5 text-[#7E0D1B] dark:text-[#F5D88A]" />
                <h2 className="font-display text-2xl font-semibold text-[#5E1119] dark:text-[#FFF6E5]">
                  My Account
                </h2>
              </div>
              <button
                type="button"
                onClick={closeAccount}
                aria-label="Close account modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#5E1119] dark:text-[#FFF6E5] hover:bg-[#7E0D1B]/10 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <p className="text-sm text-[#5B3E2F] dark:text-[#D4EEF3] leading-relaxed">
                Pre-fill your Sankalpa details so priests can include your name and birth star on added rituals. Existing AstroVed sign-in attaches directly at checkout.
              </p>

              <div className="space-y-1.5">
                <label
                  htmlFor="devoteeName"
                  className="block text-xs font-medium text-[#5B2711] dark:text-[#F5D88A]"
                >
                  Devotee Name
                </label>
                <input
                  id="devoteeName"
                  value={devoteeName}
                  onChange={(e) => setDevoteeName(e.target.value)}
                  placeholder="Full name for Sankalpa"
                  className="w-full h-11 rounded-lg border border-[#DEC07D] dark:border-[#E5B95E]/35 bg-white dark:bg-[#196B7D] px-3.5 text-sm text-[#3B1E12] dark:text-[#FFF6E5] placeholder:text-[#8E7768] dark:placeholder:text-[#B5DDE5]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="birthStar"
                  className="block text-xs font-medium text-[#5B2711] dark:text-[#F5D88A]"
                >
                  Birth Star (Nakshatra)
                </label>
                <input
                  id="birthStar"
                  value={birthStar}
                  onChange={(e) => setBirthStar(e.target.value)}
                  placeholder="e.g., Rohini, Ashwini, Magha"
                  className="w-full h-11 rounded-lg border border-[#DEC07D] dark:border-[#E5B95E]/35 bg-white dark:bg-[#196B7D] px-3.5 text-sm text-[#3B1E12] dark:text-[#FFF6E5] placeholder:text-[#8E7768] dark:placeholder:text-[#B5DDE5]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="accountEmail"
                  className="block text-xs font-medium text-[#5B2711] dark:text-[#F5D88A]"
                >
                  Email Address
                </label>
                <input
                  id="accountEmail"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-11 rounded-lg border border-[#DEC07D] dark:border-[#E5B95E]/35 bg-white dark:bg-[#196B7D] px-3.5 text-sm text-[#3B1E12] dark:text-[#FFF6E5] placeholder:text-[#8E7768] dark:placeholder:text-[#B5DDE5]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={closeAccount}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Save Details
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
