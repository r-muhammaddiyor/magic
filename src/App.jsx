import { AnimatedThemeToggler } from './components/ui/animated-theme-toggler.jsx';
import { Meteors } from '@/components/ui/meteors';
import { TypingAnimation } from '@/components/ui/typing-animation';
import { Lens } from '@/components/ui/lens';
import { ShimmerButton } from '@/components/ui/shimmer-button';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { PixelImage } from '@/components/ui/pixel-image';
import { MagicCard } from '@/components/ui/magic-card';
import { CodeComparison } from '@/components/ui/code-comparison';
import { NeonGradientCard } from '@/components/ui/neon-gradient-card';
import { CoolMode } from '@/components/ui/cool-mode';
import { Button } from '@/components/ui/button';
import { PulsatingButton } from '@/components/ui/pulsating-button';
import { WarpBackground } from '@/components/ui/warp-background';
import { InteractiveHoverButton } from '@/components/ui/interactive-hover-button';
import { File, Folder, Tree } from '@/components/ui/file-tree';
import { MarqueeDemo } from './components/Marque';
import { TerminalDemo } from './components/Terminal';
import { ConfettiSideCannons } from './components/Confet';
import MarqueeImg from '@/components/MarqueImg';
import { GlobeDemo } from './components/Globe.jsx';
import { AvatarCirclesDemo } from './components/Avatar.jsx';
import CloudDemu from '@/components/Cloud';
import Pointer from './components/Pointer.jsx';
import AnimatedBeamMultipleOutputDemo from './components/Beam.jsx';

const middlewareCode = `
import { NextRequest } from 'next/server';

export const middleware = async (req: NextRequest) => {
  let user = undefined;
  let team = undefined;
  const token = req.headers.get('token'); 

  if(req.nextUrl.pathname.startsWith('/auth')) {
    user = await getUserByToken(token);

    if(!user) {
      return NextResponse.redirect('/login');
    }
  }

  if(req.nextUrl.pathname.startsWith('/team')) {
    user = await getUserByToken(token);

    if(!user) {
      return NextResponse.redirect('/login');
    }

    const slug = req.nextUrl.query.slug;
    team = await getTeamBySlug(slug); 

    if(!team) { 
      return NextResponse.redirect('/'); 
    } 
  } 

  return NextResponse.next(); 
}

export const config = {
  matcher: ['/((?!_next/|_static|_vercel|[\\w-]+\\.\\w+).*)'], 
};
`;

const seniorCode = `
import { createMiddleware, type MiddlewareFunctionProps } from '@app/(auth)/auth/_middleware';
import { auth } from '@/app/(auth)/auth/_middleware'; 
import { auth } from '@/app/(auth)/auth/_middleware'; 
import { team } from '@/app/(team)/team/_middleware';

const middlewares = {
  '/auth{/:path?}': auth,
  '/team{/:slug?}': [ auth, team ],
};

export const middleware = createMiddleware(middlewares); 

export const config = {
  matcher: ['/((?!_next/|_static|_vercel|[\\w-]+\\.\\w+).*)'],
};
`;

const ELEMENTS = [
  {
    id: '1',
    isSelectable: true,
    name: 'src',
    children: [
      {
        id: '2',
        isSelectable: true,
        name: 'app',
        children: [
          {
            id: '3',
            isSelectable: true,
            name: 'layout.tsx',
          },
          {
            id: '4',
            isSelectable: true,
            name: 'page.tsx',
          },
        ],
      },
      {
        id: '5',
        isSelectable: true,
        name: 'components',
        children: [
          {
            id: '6',
            isSelectable: true,
            name: 'header.tsx',
          },
          {
            id: '7',
            isSelectable: true,
            name: 'footer.tsx',
          },
        ],
      },
      {
        id: '8',
        isSelectable: true,
        name: 'lib',
        children: [
          {
            id: '9',
            isSelectable: true,
            name: 'utils.ts',
          },
        ],
      },
    ],
  },
];

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Meteors />
      <AnimatedThemeToggler className="fixed bottom-10 right-10" />

      <div className="mx-auto max-w-[1130px] p-5 flex flex-col gap-10">
        <TypingAnimation className="text-4xl">Bu saytni magic ui da qildim!</TypingAnimation>

        <Lens>
          <img src="/card-img.jpg" alt="Lens Demo" />
        </Lens>

        <ShimmerButton className="inline-block w-[150px]">Button</ShimmerButton>

        <PixelImage src="/card-img.jpg" grid="8x8" />

        <MagicCard>
          <div className="p-4">
            <p>Hello World</p>
            <span>Hover me</span>
          </div>
        </MagicCard>

        <CodeComparison
          beforeCode={middlewareCode}
          afterCode={seniorCode}
          language="javascript"
          filename="middleware.ts"
          darkTheme="github-dark"
          highlightColor="rgba(101, 117, 133, 0.16)"
        />

        <NeonGradientCard className="max-w-sm items-center justify-center text-center">
          <span className="pointer-events-none z-10 h-full bg-gradient-to-br from-[#ff2975] from-35% to-[#00FFF1] bg-clip-text text-center text-3xl leading-none font-bold tracking-tighter text-balance whitespace-pre-wrap text-transparent md:text-5xl xl:text-6xl dark:drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)]">
            Neon Gradient Card
          </span>
        </NeonGradientCard>
        <div className="relative justify-center">
          <CoolMode
            options={{
              particle:
                'https://pbs.twimg.com/profile_images/1782811051504885763/YR5-kWOI_400x400.jpg',
            }}
          >
            <Button>Click Me!</Button>
          </CoolMode>
        </div>

        <PulsatingButton>Pulsating Button</PulsatingButton>

        <WarpBackground>
          <div className="w-80">
            <p>Warp Background</p>
            <p>This is a component that creates a warp background effect.</p>
          </div>
        </WarpBackground>

        <div>
          <InteractiveHoverButton>Interactive Hover Button</InteractiveHoverButton>
        </div>

        <div className="bg-background relative flex h-[300px] w-1/2 flex-col items-center justify-center overflow-hidden rounded-lg border">
          <Tree
            className="bg-background overflow-hidden rounded-md p-2"
            initialSelectedId="7"
            initialExpandedItems={['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11']}
            elements={ELEMENTS}
          >
            <Folder element="src" value="1">
              <Folder value="2" element="app">
                <File value="3">
                  <p>layout.tsx</p>
                </File>
                <File value="4">
                  <p>page.tsx</p>
                </File>
              </Folder>
              <Folder value="5" element="components">
                <Folder value="6" element="ui">
                  <File value="7">
                    <p>button.tsx</p>
                  </File>
                </Folder>
                <File value="8">
                  <p>header.tsx</p>
                </File>
                <File value="9">
                  <p>footer.tsx</p>
                </File>
              </Folder>
              <Folder value="10" element="lib">
                <File value="11">
                  <p>utils.ts</p>
                </File>
              </Folder>
            </Folder>
          </Tree>
        </div>

        <MarqueeDemo />

        <TerminalDemo />

        <ConfettiSideCannons />

        <MarqueeImg />

        <GlobeDemo />

        <AvatarCirclesDemo />

        <CloudDemu />

        <Pointer />

        <AnimatedBeamMultipleOutputDemo/>
        
      </div>
    </>
  );
}
