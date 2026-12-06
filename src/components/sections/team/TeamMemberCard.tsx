import { Linkedin, Instagram, Mail } from 'lucide-react';
import type { TeamMember } from './types';

// 44px tap area around a 16px icon; the negative margin keeps the layout footprint at icon size
const iconLink = '-m-3.5 inline-flex h-11 w-11 items-center justify-center text-ash transition-colors hover:text-gold-light';

export default function TeamMemberCard({ name, role, image, bio, shortBio, social }: TeamMember) {
  return (
    <article className="group flex h-full flex-col max-lg:text-center">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#18213a]">
        <img
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          src={image}
          alt={name}
          loading="lazy"
        />
        {/* Longer bio on hover — the short bio below is always visible */}
        <div className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-4 pb-4 pt-14 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-[13px] leading-[1.55] text-paper">{bio}</p>
        </div>
      </div>

      <h3 className="mt-5 text-[17px] font-semibold leading-snug text-paper">{name}</h3>
      <p className="mt-1 text-[13.5px] text-gold-light max-lg:text-balance">{role}</p>
      {shortBio && <p className="mt-3 text-[13.5px] leading-[1.6] text-mist">{shortBio}</p>}

      <div className="mt-auto flex gap-7 pt-4 max-lg:justify-center">
        {social.linkedin && (
          <a href={social.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${name} on LinkedIn`} className={iconLink}>
            <Linkedin className="h-4 w-4" />
          </a>
        )}
        {social.instagram && (
          <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${name} on Instagram`} className={iconLink}>
            <Instagram className="h-4 w-4" />
          </a>
        )}
        {social.email && (
          <a href={`mailto:${social.email}`} aria-label={`Email ${name}`} className={iconLink}>
            <Mail className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  );
}
