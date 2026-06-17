import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto pt-10 pb-8 px-6 text-center border-t border-gray-100 bg-gray-50/50">
      {/* Commission Disclaimer */}
      <p className="text-[10px] sm:text-[16px] text-gray-400 max-w-xs mx-auto leading-relaxed">
        이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
      </p>

      {/* Copyright */}
      <p className="text-[10px] sm:text-[14px] text-gray-400/80 mt-4 tracking-tight">
        © {new Date().getFullYear()} buy_lab.zip. All rights reserved.
      </p>
    </footer>
  );
};
