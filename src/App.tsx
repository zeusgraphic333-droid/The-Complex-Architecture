import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, LoginForm, SignUpForm, AuthCallback, AuthGuard } from './features/auth';
import { Shell } from './components/Shell';
import { DashboardPage } from './features/dashboard';
import { HTMAResultPage } from './features/htma';
import { AllergyPanelPage } from './features/allergy';
import { BookingPage } from './features/booking';
import { ProfilePage } from './features/profile';
import { LandingPage } from './features/landing';
import { ApothecaryGrid, ProductDetailPage } from './features/apothecary';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* ── Public routes ─────────────────────────── */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/apothecary" element={<ApothecaryGrid />} />
          <Route path="/apothecary/:productId" element={<ProductDetailPage />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignUpForm />} />
          <Route path="/auth/callback" element={<AuthCallback />} />

          {/* ── Protected routes — AuthGuard + Shell ──── */}
          <Route
            element={
              <AuthGuard>
                <Shell />
              </AuthGuard>
            }
          >
            <Route path="/portal" element={<DashboardPage />} />
            <Route path="/portal/htma" element={<HTMAResultPage />} />
            <Route path="/portal/htma/:id" element={<HTMAResultPage />} />
            <Route path="/portal/allergy" element={<AllergyPanelPage />} />
            <Route path="/portal/booking" element={<BookingPage />} />
            <Route path="/portal/profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
