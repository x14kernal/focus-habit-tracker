import { HatGlasses } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="h-full flex flex-col items-center justify-center gap-6 pb-32 text-stone-400">
      <HatGlasses className="w-50 h-50" />
      <p className="text-5xl font-black ">404 Not Found!</p>
    </div>
  );
}
