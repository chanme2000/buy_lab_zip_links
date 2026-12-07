import { useState } from 'react';
import data from './data/data.json';
import { ProfileHeader } from './components/ProfileHeader';
import { SearchBar } from './components/SearchBar';
import { DisclosureText } from './components/DisclosureText';
import { ProductCardList } from './components/ProductCardList';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { Footer } from './components/Footer';
import type { DataPayload } from './types';

// Load static typed data
const payload = data as DataPayload;

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  // Filtering Logic
  const filteredProducts = payload.links.filter((product) => {
    if (!searchTerm.trim()) return true;

    const query = searchTerm.replace('#', '').trim().toLowerCase();
    
    // Check title match
    const titleMatch = product.title.toLowerCase().includes(query);
    
    // Check tags match (ignore # symbol)
    const tagsMatch = product.tags.some((tag) =>
      tag.replace('#', '').toLowerCase().includes(query)
    );

    return titleMatch || tagsMatch;
  });

  return (
    <div className="min-h-screen bg-gray-100/60 flex justify-center items-stretch font-sans">
      {/* Mobile-first central wrapper */}
      <div className="w-full max-w-[480px] md:max-w-3xl lg:max-w-7xl bg-[#F9FAFB] shadow-2xl border-x border-gray-100 flex flex-col relative min-h-screen">
        {/* Profile Header Area */}
        <ProfileHeader profile={payload.profile} />

        {/* Real-time Search Area */}
        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        {/* Disclosure statement before products */}
        <DisclosureText />

        {/* Dynamic Product list */}
        <main className="flex-1 pb-12">
          <ProductCardList products={filteredProducts} />
        </main>

        {/* Scroll-to-Top Floating Action Button */}
        <ScrollToTopButton />

        {/* Legal warning & Copyright footer */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
