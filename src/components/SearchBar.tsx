import React from 'react';
import { Search, X } from 'lucide-react';
import { Input } from './ui/input';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="px-6 py-2 w-full lg:max-w-xl lg:mx-auto">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
        <Input
          type="text"
          placeholder="상품명이나 해시태그를 검색해보세요"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-10 pr-10 py-5 w-full bg-white border-gray-200 text-sm rounded-xl focus-visible:ring-1 focus-visible:ring-blue-500 shadow-sm transition-all placeholder:text-gray-400"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="검색어 초기화"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
