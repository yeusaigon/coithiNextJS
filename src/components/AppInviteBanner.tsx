'use client';

import React, { useEffect, useState } from 'react';
import { FaAndroid, FaDownload, FaXmark } from 'react-icons/fa6';

const APK_RELEASE_URL = 'https://github.com/yeusaigon/CoithiAPK/releases/latest';
const DISMISS_KEY = 'coithi_apk_invite_dismissed_v1';

interface AppInviteBannerProps {
  variant?: 'admin' | 'public';
}

export default function AppInviteBanner({ variant = 'admin' }: AppInviteBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const dismissed = window.localStorage.getItem(DISMISS_KEY);
      if (dismissed !== 'true') {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Thông báo cài đặt ứng dụng Android"
      className={
        variant === 'admin'
          ? 'border-b border-[#002147]/15 bg-[#002147] text-white px-4 py-2.5 sm:px-6 lg:px-8 shrink-0 z-20'
          : 'mx-auto mt-4 w-full max-w-6xl px-5 sm:px-8'
      }
    >
      <div
        className={
          variant === 'admin'
            ? 'mx-auto flex max-w-6xl 2xl:max-w-7xl flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between'
            : 'flex flex-col gap-3 rounded-xl border border-[#002147]/15 bg-[#002147] px-4 py-3.5 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-5'
        }
      >
        <div className="flex items-start gap-3 sm:items-center min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/25">
            <FaAndroid className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#D4AF37]/25 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FFE699]">
                Mới • App Android
              </span>
              <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                Sổ Tay Coi Thi đã có phiên bản ứng dụng Android (APK)
              </p>
            </div>
            <p className="mt-0.5 text-[11px] sm:text-xs text-blue-100/85 leading-relaxed">
              Phiên bản Web ngừng phát triển tính năng mới. Cài app Android để nhắc lịch tự động, dùng offline và đồng bộ dữ liệu.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          <a
            href={APK_RELEASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1a73e8] hover:bg-[#1765cc] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors whitespace-nowrap"
          >
            <FaDownload className="h-3.5 w-3.5" />
            <span>Tải APK ngay</span>
          </a>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Đóng thông báo cài app"
            title="Đóng thông báo"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-blue-100/80 hover:bg-white/10 hover:text-white transition-colors"
          >
            <FaXmark className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
