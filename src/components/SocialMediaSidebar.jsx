import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  MessageCircle,
} from 'lucide-react';

const socialLinks = [
  {
    name: 'Facebook',
    icon: Facebook,
    url: 'https://www.facebook.com/',
    color: 'hover:bg-blue-600',
  },
  {
    name: 'Instagram',
    icon: Instagram,
    url: 'https://www.instagram.com/',
    color: 'hover:bg-pink-600',
  },
  {
    name: 'YouTube',
    icon: Youtube,
    url: 'https://www.youtube.com/',
    color: 'hover:bg-red-600',
  },
  {
    name: 'Twitter / X',
    icon: Twitter,
    url: 'https://x.com/',
    color: 'hover:bg-sky-500',
  },
  {
    name: 'WhatsApp',
    icon: MessageCircle,
    url: 'https://wa.me/',
    color: 'hover:bg-green-600',
  },
];

export default function SocialMediaSidebar() {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
      {socialLinks.map(({ name, icon: Icon, url, color }) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
          className={`w-11 h-11 flex items-center justify-center
            bg-gray-800 text-white rounded-l-lg shadow-lg
            transition-all duration-300 hover:-translate-x-2 ${color}`}
        >
          <Icon size={21} />
        </a>
      ))}
    </div>
  );
}
