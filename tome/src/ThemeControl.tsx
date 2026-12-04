import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { CycleButton } from '@arcanearts/react';

const themes = ['System', 'Light', 'Dark'] as const;
const icons = { System: Monitor, Light: Sun, Dark: Moon };

export function ThemeControl() {
  const [theme, setTheme] = useState(() => {
    try { return themes.find(candidate => candidate === localStorage.getItem('tome-theme')) ?? 'System'; }
    catch { return 'System' as const; }
  });
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    function apply() {
      const dark = theme === 'System' ? media.matches : theme === 'Dark';
      document.documentElement.classList.toggle('dark', dark);
      document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    }
    apply();
    media.addEventListener('change', apply);
    try { localStorage.setItem('tome-theme', theme); } catch {}
    return () => media.removeEventListener('change', apply);
  }, [theme]);
  const Icon = icons[theme];
  return <div className="theme-control"><CycleButton label="Theme" value={theme} values={themes} onValueChange={setTheme}
    renderValue={value => <><Icon size={15} />{value}</>} /></div>;
}
