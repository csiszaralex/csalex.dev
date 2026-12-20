import appIcon from '@/app/icon.png';
import { ModeToggle } from '@/components/mode-toggle';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { githubUrl, linkedinUrl } from '@/lib/site';
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons';
import Image from 'next/image';
import Link from 'next/link';

// Each id must match a section's id attribute (components/projects.tsx, experience.tsx,
// about.tsx, contact.tsx).
const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  return (
    <header className='navbar-fade sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60'>
      <div className='container mx-auto flex h-16 max-w-6xl items-center justify-between px-4'>
        {/* Logo / Név - Monospace a mérnöki hatásért */}
        <Link
          href='/'
          className='font-bold text-xl tracking-tight flex items-center gap-1 hover:opacity-80 transition-opacity'
        >
          <Image
            src={appIcon}
            alt=''
            sizes='2rem'
            preload
            className='h-8 w-8 rounded-full object-cover border border-border/50'
          />
          {/* Minimalista Logo */}
          <span className='text-foreground'>Alex</span>
          {/* A pont színe követi a témát (Narancs/Kék) */}
          <span className='text-primary text-2xl leading-none'>.</span>
        </Link>

        {/* Jobb oldal: Ikonok + Theme Toggle */}
        <div className='flex items-center gap-2'>
          <nav aria-label='Sections' className='hidden md:flex items-center gap-1 mr-4'>
            {sections.map((section) => (
              <Link
                key={section.id}
                href={`#${section.id}`}
                className={buttonVariants({ variant: 'ghost', size: 'sm' })}
              >
                {section.label}
              </Link>
            ))}
          </nav>

          <div className='flex items-center gap-2 pr-4 border-r border-border'>
            <Link
              href={githubUrl}
              target='_blank'
              rel='noopener noreferrer'
              className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'max-md:size-11')}
            >
              <GithubIcon className='h-5 w-5' />
              <span className='sr-only'>GitHub</span>
            </Link>
            <Link
              href={linkedinUrl}
              target='_blank'
              rel='noopener noreferrer'
              className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'max-md:size-11')}
            >
              <LinkedinIcon className='h-5 w-5' />
              <span className='sr-only'>LinkedIn</span>
            </Link>
          </div>

          <div className='pl-2'>
            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
