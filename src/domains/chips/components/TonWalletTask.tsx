"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTonConnectUI, useTonWallet } from "@tonconnect/ui-react";
import { toast } from "sonner";
import { WalletMinimal } from "lucide-react";
import { useProfile } from "@/contexts/ProfileContext";

export default function TonWalletTask() {
  const wallet = useTonWallet();
  const [tonConnectUI] = useTonConnectUI();
  const { refreshProfile, profile } = useProfile();

  const [connecting, setConnecting] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const [bonusClaimed, setBonusClaimed] = useState(false);
  const autoClaimedForAddress = useRef<string | null>(null);

  useEffect(() => {
    setBonusClaimed(Boolean(profile.is_wallet_connected));
  }, [profile.is_wallet_connected]);

  const walletAddress = useMemo(
    () => wallet?.account?.address || profile.wallet_address || "",
    [profile.wallet_address, wallet?.account?.address]
  );
  const friendlyAddress = walletAddress
    ? `${walletAddress.slice(0, 4)}...${walletAddress.slice(-4)}`
    : null;
  const isConnected = Boolean(wallet?.account?.address);
  const connectedAddress = wallet?.account?.address;
  const connectedNetwork = wallet?.account?.chain;

  useEffect(() => {
    if (!connectedAddress) {
      autoClaimedForAddress.current = null;
    }
  }, [connectedAddress]);

  const handleConnect = async () => {
    try {
      setConnecting(true);
      await tonConnectUI.openModal();
    } catch (error) {
      console.error(error);
      toast.error("Unable to open TON wallet selector");
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    try {
      await tonConnectUI.disconnect();
      setBonusClaimed(false);
      autoClaimedForAddress.current = null;
    } catch (error) {
      console.error(error);
      toast.error("Failed to disconnect wallet");
    }
  };

  const claimTonBonus = useCallback(async () => {
    if (!connectedAddress) {
      toast.error("Connect your TON wallet first");
      return;
    }
    if (bonusClaimed) {
      toast.success("Wallet bonus already claimed");
      return;
    }

    setClaiming(true);
    try {
      const res = await fetch("/api/gateway/connect-wallet", {
        method: "POST",
        body: JSON.stringify({
          address: connectedAddress,
          network: connectedNetwork,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data?.success) {
        toast("Wallet bonus", {
          description: data?.message || "Failed to apply wallet bonus",
          duration: 3200,
        });
        return;
      }

      toast.success("TON wallet connected! +10 chips added.");
      setBonusClaimed(true);
      await refreshProfile();
    } catch (error) {
      console.error(error);
      toast.error("Could not save wallet connection");
    } finally {
      setClaiming(false);
    }
  }, [bonusClaimed, connectedAddress, connectedNetwork, refreshProfile]);

  useEffect(() => {
    if (!connectedAddress || bonusClaimed || claiming) return;
    if (autoClaimedForAddress.current === connectedAddress) return;
    autoClaimedForAddress.current = connectedAddress;
    claimTonBonus();
  }, [bonusClaimed, claimTonBonus, claiming, connectedAddress]);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl p-3 mb-3",
        "bg-white/[0.04] border border-white/10",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_4px_20px_rgba(0,0,0,0.35)]",
        isConnected ? "border-neon-cyan/40 bg-neon-cyan/5" : ""
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-neon-yellow/10 border border-neon-yellow/30">
            <WalletMinimal className="h-4 w-4 text-neon-yellow" />
          </span>
          <div className="space-y-0.5">
            <div className="text-white text-sm font-medium">Connect TON wallet</div>
            <div className="text-[11px] text-emerald-300/90">+10 chips</div>
            {friendlyAddress && (
              <div className="text-[10px] text-white/60">Connected: {friendlyAddress}</div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={isConnected ? handleDisconnect : handleConnect}
            variant="ghost"
            className={cn(
              "h-8 px-3 rounded-xl text-xs font-semibold bg-white/10 text-white/80 hover:bg-white/15",
              isConnected ? "border border-neon-cyan/40" : "text-neon-yellow"
            )}
            disabled={connecting}
          >
            {bonusClaimed ? "DONE" : isConnected ? "Disconnect" : connecting ? "Opening..." : "Connect"}
          </Button>
          {/* <Button
            onClick={claimTonBonus}
            disabled={!isConnected || claiming || bonusClaimed}
            variant="ghost"
            className={cn(
              "h-8 px-3 rounded-xl text-xs font-semibold",
              bonusClaimed
                ? "bg-white/10 text-white/50"
                : "bg-emerald-500 text-black hover:bg-emerald-400"
            )}
          >
            {bonusClaimed ? "DONE" : claiming ? "ADDING..." : "CLAIM"}
          </Button> */}
        </div>
      </div>
    </div>
  );
}
