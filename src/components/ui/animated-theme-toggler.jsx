import { useCallback, useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { flushSync } from 'react-dom';
import { cn } from '@/lib/utils';

export const AnimatedThemeToggler = ({ className, duration = 400, ...props }) => {
  const [isDark, setIsDark] = useState(false);
  const buttonRef = useRef(null);

  // ⚡ Refreshdan keyin localStorage o'qish
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const isDarkTheme =
      savedTheme === 'dark' ||
      (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);

    setIsDark(isDarkTheme);
    if (isDarkTheme) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, []);

  const toggleTheme = useCallback(() => {
    if (!buttonRef.current) return;

    // ⚡ Animatsiyali toggle
    const { top, left, width, height } = buttonRef.current.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const maxRadius = Math.hypot(
      Math.max(left, window.innerWidth - left),
      Math.max(top, window.innerHeight - top)
    );

    // Start animation
    document
      .startViewTransition?.(() => {
        flushSync(() => {
          const newTheme = !isDark;
          setIsDark(newTheme);

          if (newTheme) document.documentElement.classList.add('dark');
          else document.documentElement.classList.remove('dark');

          localStorage.setItem('theme', newTheme ? 'dark' : 'light');
        });
      })
      ?.ready.then(() => {
        // ClipPath animation for smooth transition
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`],
          },
          {
            duration,
            easing: 'ease-in-out',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      });
  }, [isDark, duration]);

  return (
    <button ref={buttonRef} onClick={toggleTheme} className={cn(className)} {...props}>
      {isDark ? <Sun /> : <Moon />}
      <span className="sr-only">Toggle theme</span>
    </button>
  );
};
