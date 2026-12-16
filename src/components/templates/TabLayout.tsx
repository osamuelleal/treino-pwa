import { Outlet } from 'react-router-dom';
import { BottomNav } from '@/components/organisms/BottomNav';

export function TabLayout() {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-[480px] sm:border-x sm:border-border/60">
      <Outlet />
      <BottomNav />
    </div>
  );
}
