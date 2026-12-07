import React from 'react';
import { Info } from 'lucide-react';

export const DisclosureText: React.FC = () => {
  return (
    <div className="mx-6 lg:mx-auto lg:max-w-xl lg:w-[calc(100%-3rem)] my-2 px-4 py-3 rounded-lg bg-gray-50 border border-gray-100/80 flex items-start gap-2.5">
      <Info className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
      <p className="text-[16px] text-gray-500 leading-normal font-medium">
        이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
      </p>
    </div>
  );
};
