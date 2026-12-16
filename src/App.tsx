import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { TabLayout } from '@/components/templates/TabLayout';
import { useAppStore } from '@/store/useAppStore';
import { OnboardingPage } from '@/pages/OnboardingPage';
import { TodayPage } from '@/pages/TodayPage';
import { WorkoutsPage } from '@/pages/WorkoutsPage';
import { WorkoutEditorPage } from '@/pages/WorkoutEditorPage';
import { ActiveWorkoutPage } from '@/pages/ActiveWorkoutPage';
import { ProgressPage } from '@/pages/ProgressPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { ExerciseDetailPage } from '@/pages/ExerciseDetailPage';

function RequireProfile() {
  const profile = useAppStore((s) => s.profile);
  if (!profile) return <OnboardingPage />;
  return <Outlet />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<RequireProfile />}>
        <Route element={<TabLayout />}>
          <Route path="/" element={<TodayPage />} />
          <Route path="/treinos" element={<WorkoutsPage />} />
          <Route path="/progresso" element={<ProgressPage />} />
        </Route>
        <Route path="/perfil" element={<ProfilePage />} />
        <Route path="/treinos/:workoutId" element={<WorkoutEditorPage />} />
        <Route path="/treino-ativo" element={<ActiveWorkoutPage />} />
        <Route path="/exercicios/:exerciseId" element={<ExerciseDetailPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
