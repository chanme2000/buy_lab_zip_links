import React from 'react';
import { HelpCircle } from 'lucide-react';
import type { ProductLink } from '../types';
import { ProductCard } from './ProductCard';

interface ProductCardListProps {
  products: ProductLink[];
}

export const ProductCardList: React.FC<ProductCardListProps> = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
        <div className="p-3.5 rounded-full bg-gray-50 border border-gray-100 text-gray-400 mb-3.5">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-gray-900">검색 결과가 없습니다</h3>
        <p className="text-xs text-gray-400 mt-1.5 max-w-[240px] leading-relaxed">
          다른 키워드로 검색하거나 스펠링이 정확한지 확인해보세요.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 px-6 py-2">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
