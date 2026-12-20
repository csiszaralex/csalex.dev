import { contactEmail, githubUrl, linkedinUrl, siteName } from '@/lib/site';
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons';
import { Mail } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className='border-t border-border/40 bg-background/50 backdrop-blur-sm py-6 mt-12'>
      <div className='container max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6'>
        <div className='flex flex-col items-center md:items-start gap-2'>
          <span className='text-lg font-bold font-mono tracking-tighter'>
            {siteName.toUpperCase().replaceAll(' ', '_')}
          </span>
          <p className='text-sm text-muted-foreground text-center md:text-left'>
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <div className='flex items-center gap-6'>
          <Link
            href={githubUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='p-3 -m-3 text-muted-foreground hover:text-primary transition-colors'
          >
            <GithubIcon className='w-5 h-5' />
            <span className='sr-only'>GitHub</span>
          </Link>
          <Link
            href={linkedinUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='p-3 -m-3 text-muted-foreground hover:text-primary transition-colors'
          >
            <LinkedinIcon className='w-5 h-5' />
            <span className='sr-only'>LinkedIn</span>
          </Link>
          <Link
            href={`mailto:${contactEmail}`}
            className='p-3 -m-3 text-muted-foreground hover:text-primary transition-colors'
          >
            <Mail className='w-5 h-5' />
            <span className='sr-only'>Email</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
