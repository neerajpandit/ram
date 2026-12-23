import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  MessageCircle,
  Share2,
  X,
} from 'lucide-react';
import { useState } from 'react';

const socialLinks = [
  {
    name: 'Facebook',
    icon: Facebook,
    url: 'https://www.facebook.com/Rampartyofficial',
    color: 'hover:bg-[#1877F2]',
    shadow: 'hover:shadow-[#1877F2]/40',
  },
  {
    name: 'Instagram',
    icon: Instagram,
    url: 'https://www.instagram.com/rashtriyaadhikarmorcha_ram/',
    color:
      'hover:bg-gradient-to-tr hover:from-[#FCAF45] hover:via-[#DD2A7B] hover:to-[#8134AF]',
    shadow: 'hover:shadow-pink-500/40',
  },
  {
    name: 'YouTube',
    icon: Youtube,
    url: 'https://www.youtube.com/@RashtriyaAdhikarMorcha_ram',
    color: 'hover:bg-[#FF0000]',
    shadow: 'hover:shadow-red-500/40',
  },
  {
    name: 'Twitter / X',
    icon: Twitter,
    url: 'https://x.com/alankar82',
    color: 'hover:bg-black',
    shadow: 'hover:shadow-gray-500/40',
  },
  // {
  //   name: 'WhatsApp',
  //   icon: MessageCircle,
  //   url: 'https://wa.me/+91',
  //   color: 'hover:bg-[#25D366]',
  //   shadow: 'hover:shadow-green-500/40',
  // },
];

export default function SocialMediaSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-0 top-1/2 z-[100] -translate-y-1/2">
      {/* Desktop social dock */}
      <div className=" flex-col items-end gap-2 sm:flex">
        {socialLinks.map(({ name, icon: Icon, url, color, shadow }) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit our ${name}`}
            title={name}
            className={`
              group relative flex h-12 w-12 items-center justify-center
              overflow-hidden rounded-l-2xl border border-white/20
              bg-[#631919] text-white shadow-lg backdrop-blur-xl
              transition-all duration-300 ease-out
              hover:w-40 hover:-translate-x-1 hover:shadow-xl
              ${color} ${shadow}
            `}
          >
            <span className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <Icon
              size={21}
              className="relative z-10 shrink-0 transition-transform duration-300 group-hover:scale-110"
            />

            <span className="ml-3 w-0 overflow-hidden whitespace-nowrap text-sm font-bold opacity-0 transition-all duration-300 group-hover:w-24 group-hover:opacity-100">
              {name}
            </span>
          </a>
        ))}
      </div>

      {/* Mobile floating button */}
      {/* <div className="relative sm:hidden">
        {open && (
          <div className="absolute bottom-16 right-3 flex flex-col items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-300">
            {socialLinks.map(({ name, icon: Icon, url, color }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit our ${name}`}
                className={`
                  flex h-11 w-11 items-center justify-center
                  rounded-full border border-white/20
                  bg-[#631919] text-white shadow-xl
                  transition-all duration-300 hover:scale-110
                  ${color}
                `}
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close social links' : 'Open social links'}
          aria-expanded={open}
          className="
            mr-3 flex h-12 w-12 items-center justify-center
            rounded-full border border-white/30
            bg-gradient-to-br from-[#FF8A32] to-[#631919]
            text-white shadow-[0_5px_25px_rgba(99,25,25,0.4)]
            transition-all duration-300 hover:scale-110
          "
        >
          {open ? <X size={22} /> : <Share2 size={21} />}
        </button>
      </div> */}
    </div>
  );
}
