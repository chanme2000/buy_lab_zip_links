import React from 'react';
import { Instagram, Youtube } from 'lucide-react';
import type { Profile } from '../types';

interface ProfileHeaderProps {
  profile: Profile;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ profile }) => {
  return (
    <div className="flex flex-col items-center pt-8 pb-6 px-6 text-center">
      {/* Avatar with Ring Animation */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
        <img
          src={profile.avatarUrl}
          alt={profile.id}
          className="relative w-24 h-24 rounded-full border-2 border-white object-cover shadow-md transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* ID / Name */}
      <h1 className="mt-4 text-2xl font-bold text-gray-900 tracking-tight">
        {profile.id}
      </h1>

      {/* Description */}
      <p className="mt-2 text-md text-gray-500 max-w-xs leading-relaxed">
        {profile.description}
      </p>

      {/* Social Media Links */}
      <div className="flex items-center gap-4 mt-5">
        {profile.socials.instagram && (
          <a
            href={profile.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white text-gray-700 hover:text-pink-600 shadow-sm border border-gray-100 transition-all duration-200 hover:scale-110 hover:shadow-md"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
        )}

        {profile.socials.threads && (
          <a
            href={profile.socials.threads}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white text-gray-700 hover:text-black shadow-sm border border-gray-100 transition-all duration-200 hover:scale-110 hover:shadow-md"
            aria-label="Threads"
          >
            {/* Custom Threads SVG Icon */}
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 fill-current"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M13.685 14.867c.487-.783.743-1.637.743-2.61v-.38h-.024c-.035-1.047-.367-1.892-.992-2.522-.628-.63-1.464-.947-2.493-.947-.94 0-1.748.283-2.392.836-.645.553-.972 1.344-.972 2.348v.2c0 1 .324 1.8.966 2.378.64.577 1.458.87 2.434.87.696 0 1.289-.138 1.743-.408l.156-.096.126.166c.277.362.664.544 1.157.544.385 0 .72-.119.98-.354.26-.235.394-.572.394-.985v-5.266c0-.829-.214-1.466-.636-1.896-.425-.432-.977-.65-1.642-.65-.773 0-1.417.266-1.921.79-.505.526-.759 1.233-.759 2.11v1.657h-1.93V11c0-1.45.454-2.613 1.352-3.468.9-.855 2.05-1.29 3.42-1.29 1.468 0 2.637.426 3.483 1.272.846.845 1.275 1.956 1.275 3.308v6.786c0 .485.08.887.24 1.201.158.314.417.472.772.472.227 0 .463-.058.706-.172v1.895c-.562.247-1.129.37-1.688.37-1.077 0-1.848-.328-2.296-.975-.448-.646-.676-1.543-.676-2.67v-.042zm-2.714-1.066c-.463 0-.82-.124-1.062-.37-.24-.246-.363-.6-.363-1.05v-.273c0-.448.12-.8.361-1.047.24-.248.598-.372 1.064-.372.469 0 .828.124 1.07.37.242.248.364.599.364 1.05v.273c0 .45-.122.804-.365 1.05-.242.246-.6.37-1.07.37z" />
            </svg>
          </a>
        )}

        {profile.socials.youtube && (
          <a
            href={profile.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white text-gray-700 hover:text-red-600 shadow-sm border border-gray-100 transition-all duration-200 hover:scale-110 hover:shadow-md"
            aria-label="YouTube"
          >
            <Youtube className="w-5 h-5" />
          </a>
        )}
      </div>
    </div>
  );
};
