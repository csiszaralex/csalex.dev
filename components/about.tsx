import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { primaryTools, secondaryTools } from '@/lib/tools';
import { cn } from '@/lib/utils';
import { Code, Download, Languages, Layers, MapPin, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import portrait from '@/assets/about/portrait.jpg';
import { siteName } from '@/lib/site';

const toolGroups = [
  {
    title: 'What I use most',
    icon: Star,
    iconClass: 'text-blue-500',
    badgeClass: 'bg-blue-500/5 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10',
    tools: primaryTools.map(({ icon }) => icon.title),
  },
  {
    title: 'Also worked with',
    icon: Layers,
    iconClass: 'text-purple-500',
    badgeClass: 'bg-purple-500/5 text-purple-600 dark:text-purple-400 hover:bg-purple-500/10',
    tools: secondaryTools,
  },
];

// Alex's answers, 2026-12-20. "Available now" stays true for as long as he is looking.
const profileFacts = [
  { icon: MapPin, text: 'Budapest · Remote' },
  { icon: Languages, text: 'Hungarian, English' },
];

// Rendered twice: first in the text column on phones, beside the tools on md and up.
function Profile({ className }: { className?: string }) {
  return (
    <div className={cn('reveal flex items-center gap-5', className)}>
      <Image
        src={portrait}
        alt={siteName}
        placeholder='blur'
        sizes='9rem'
        className='w-36 shrink-0 rounded-2xl border border-border/60 shadow-lg shadow-primary/10'
      />
      <ul className='space-y-3 text-sm text-muted-foreground'>
        {profileFacts.map(({ icon: Icon, text }) => (
          <li key={text} className='flex items-center gap-2'>
            <Icon className='w-4 h-4 text-primary shrink-0' />
            {text}
          </li>
        ))}
        <li className='flex items-center gap-2 font-medium text-foreground'>
          <span className='mx-1 h-2 w-2 shrink-0 rounded-full bg-green-500' />
          Available now
        </li>
      </ul>
    </div>
  );
}

export function About() {
  return (
    <section
      className='container max-w-6xl mx-auto px-4 py-12 md:py-20 border-t border-border/40'
      id='about'
    >
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-start'>
        {/* --- BAL OLDAL: BEMUTATKOZÁS --- */}
        <div className='reveal space-y-8'>
          <div className='space-y-2'>
            <h2 className='text-3xl md:text-4xl font-bold tracking-tight'>
              Who&apos;s behind it<span className='text-primary'>.</span>
            </h2>
            <p className='text-muted-foreground text-lg max-w-xl'>
              How I work, what I&apos;m looking for and a few things away from the keyboard.
            </p>
          </div>

          <Profile className='md:hidden' />

          <div className='prose dark:prose-invert text-muted-foreground leading-relaxed space-y-4'>
            <p>
              I&apos;m Alex, a software engineer with an M.S. in Computer Engineering from BME.
              What keeps me curious is the range of the work: untangling a messy process, designing
              how a system fits together, and then shipping it so it does its job for real people.
              When someone brings me a problem, I listen first, ask what they actually need, and
              only give advice if they want it.
            </p>
            <p>
              The work I&apos;m proudest of is the system behind my family&apos;s restaurant and
              event venue at Lake Balaton: a custom WordPress site, a CRM whose data model I
              designed and 60 n8n workflows that I mostly generate from Python. Together, they
              handle enquiries, bookings, invoicing and reviews. It has been live since autumn
              2026, keeps growing, and already saves about 20 hours of work a week.
            </p>
            <p>
              I&apos;m genuinely curious about new tools and languages, and when one grabs me, I
              dive straight in to understand how it works, sometimes still reading about it in bed,
              and then build a real project with it. I look for how things are put together, so a
              new language rarely takes me long. I love automating things, just not for the sake of
              it: I only build it if it saves more than it costs.
            </p>
            <p>
              Away from the keyboard I travel, cook and watch films, and I have an odd soft spot
              for watching emergency vehicles weave through traffic.
            </p>
            <p>
              I&apos;m looking for a team where people help each other and keep raising the bar.
            </p>
          </div>

          <div className='pt-2'>
            <Link
              href='/CV.pdf'
              target='_blank'
              rel='noopener noreferrer'
              className={cn(
                buttonVariants(),
                'gap-2 rounded-full px-6 shadow-lg shadow-primary/10 hover:shadow-primary/20 h-12',
              )}
            >
              <Download className='w-4 h-4' />
              Download CV
            </Link>
          </div>
        </div>

        {/* --- JOBB OLDAL: TECH STACK --- */}
        {/* Sticky only where the whole column fits on screen. */}
        <div className='space-y-6 pt-2 md:[@media(min-height:48rem)]:sticky md:top-24'>
          <Profile className='hidden md:flex' />

          <div className='flex items-center gap-2 mb-4'>
            <Code className='w-5 h-5 text-primary' />
            <h3 className='text-lg font-bold'>Tools I work with</h3>
          </div>

          <div className='grid gap-4'>
            {toolGroups.map(({ title, icon: Icon, iconClass, badgeClass, tools }) => (
              <Card
                key={title}
                className='reveal bg-background/50 backdrop-blur border-border/60 hover:border-primary/20 transition-colors'
              >
                <CardHeader className='py-3 px-4'>
                  <CardTitle className='text-sm font-medium flex items-center gap-2 text-foreground/80'>
                    <Icon className={cn('w-4 h-4', iconClass)} />
                    {title}
                  </CardTitle>
                </CardHeader>
                <CardContent className='px-4 pb-3 flex flex-wrap gap-1.5'>
                  {tools.map((tool) => (
                    <Badge key={tool} variant='secondary' className={cn('px-1.5 font-normal', badgeClass)}>
                      {tool}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
