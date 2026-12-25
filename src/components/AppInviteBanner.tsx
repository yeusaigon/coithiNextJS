'use client';

import React, { useState } from 'react';
import { FaAndroid, FaDownload, FaArrowUpRightFromSquare, FaXmark } from 'react-icons/fa6';

const APK_RELEASE_URL = 'https://github.com/yeusaigon/CoithiAPK/releases/latest';

interface AppInviteBannerProps {
  variant?: 'admin' | 'public';
}

export default function AppInviteBanner({ variant = 'admin' }: AppInviteBannerProps) {
  const [modalOpen, setModalOpen] = useState(true);

  return (
    <>
      {/* Persistent Top Notice Bar with Direct Download Link */}
      <div
        role="region"
        aria-label="Thông báo tải ứng dụng Android"
        className={
          variant === 'admin'
            ? 'border-b border-[#002147]/15 bg-[#002147] text-white px-4 py-2.5 sm:px-6 lg:px-8 shrink-0 z-20'
            : 'mx-auto mt-4 w-full max-w-6xl px-5 sm:px-8'
        }
      >
        <div
          className={
            variant === 'admin'
              ? 'mx-auto flex max-w-6xl 2xl:max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between'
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
                  Thông báo quan trọng
                </span>
                <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                  Vui lòng tải và cài đặt ứng dụng Android (APK) để tiếp tục sử dụng
                </p>
              </div>
              <p className="mt-0.5 text-[11px] sm:text-xs text-blue-100/85 leading-relaxed">
                Phiên bản Web đã ngừng phát triển. Tải bản mới nhất tại:{' '}
                <a
                  href={APK_RELEASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#FFE699] underline underline-offset-2 hover:text-white"
                >
                  github.com/yeusaigon/CoithiAPK/releases/latest
                </a>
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
              <span>Tải bản mới nhất (APK)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Prominent Modal Prompt Requiring/Requesting App Install */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="coithi-apk-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-800">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Đóng hộp thoại"
              className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors"
            >
              <FaXmark className="h-4 w-4" />
            </button>

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#002147] text-emerald-300 shadow-sm">
              <FaAndroid className="h-7 w-7" />
            </div>

            <div className="text-center">
              <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
                Chuyển đổi sang ứng dụng Android
              </span>
              <h2 id="coithi-apk-modal-title" className="mt-2.5 text-xl font-extrabold text-slate-900">
                Cài đặt Sổ Tay Coi Thi (APK)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Phiên bản Web đã <strong className="text-slate-900">ngừng phát triển</strong>. Quý thầy cô vui lòng tải và cài đặt ứng dụng Android để đồng bộ dữ liệu, nhận thông báo nhắc giờ coi thi và sử dụng offline ổn định hơn.
              </p>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Link tải phiên bản mới nhất
              </p>
              <a
                href={APK_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 break-all text-xs font-bold text-[#1a73e8] hover:underline"
              >
                <span>{APK_RELEASE_URL}</span>
                <FaArrowUpRightFromSquare className="h-3 w-3 shrink-0" />
              </a>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={APK_RELEASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1a73e8] hover:bg-[#1765cc] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors"
              >
                <FaDownload className="h-4 w-4" />
                <span>Tải về APK mới nhất ngay</span>
              </a>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-full rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-600 transition-colors"
              >
                Tiếp tục xem tạm bản Web
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
