import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { ProductLink } from '../types';

interface ProductCardProps {
  product: ProductLink;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <a
      href={product.coupangUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col gap-3 p-4 bg-white rounded-2xl border border-gray-100 hover:border-blue-100/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
    >
      {/* 1. Header Area: Numbering & Link Indicator */}
      <div className="flex items-center justify-between border-b border-gray-100/70 pb-2">
        <span className="text-xs sm:text-sm font-extrabold text-blue-600 tracking-wider">
          {String(product.id).padStart(3, '0')}
        </span>
        <div className="p-1.5 rounded-full bg-gray-50/50 text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all shrink-0">
          <ExternalLink className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* 2. Content Area: Image (Top aligned with Hook text) */}
      <div className="flex items-start gap-4 md:flex-col md:gap-3 md:flex-1">
        {/* Thumbnail Image */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-full md:h-auto md:aspect-square rounded-xl overflow-hidden bg-gray-50 shrink-0">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Text Info */}
        <div className="flex flex-col flex-1 min-w-0 md:w-full">
          {/* Hook statement (This is where text starts, aligned with image top) */}
          <span className="text-[10px] sm:text-[16px] font-semibold text-gray-500 tracking-tight">
            {product.hook}
          </span>

          {/* Title */}
          <h3 className="text-sm sm:text-[18px] font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
            {product.title}
          </h3>

          {/* Price */}
          <span className="mt-1.5 text-base sm:text-[20px] font-extrabold text-gray-900 tracking-tight">
            {product.price}
          </span>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mt-2.5">
            {product.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-[9px] sm:text-[12px] font-semibold px-2 py-0.5 rounded-md bg-gray-50 text-gray-500 border border-gray-100/70"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
};
