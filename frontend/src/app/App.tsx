import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LandingPage } from "./pages/LandingPage";
import { ChatPage } from "./pages/ChatPage";
import { PropertyDetailPage } from "./pages/PropertyDetailPage";
import { PropertySearchPage } from "./pages/PropertySearchPage";
import { LocalityIntelligencePage } from "./pages/LocalityIntelligencePage";
import { SavedPropertiesPage } from "./pages/SavedPropertiesPage";
import { PropertyComparisonPage } from "./pages/PropertyComparisonPage";
import { ScheduleVisitPage } from "./pages/ScheduleVisitPage";
import { AgentCommunicationPage } from "./pages/AgentCommunicationPage";
import { ProfileSettingsPage } from "./pages/ProfileSettingsPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { DashboardPage } from "./pages/DashboardPage";

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isLoggedIn, loading } = useAuth();
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }
  return isLoggedIn ? <>{children}</> : <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Protected routes */}
      <Route path="/chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
      <Route path="/property/:id" element={<ProtectedRoute><PropertyDetailPage /></ProtectedRoute>} />
      <Route path="/search" element={<ProtectedRoute><PropertySearchPage /></ProtectedRoute>} />
      <Route path="/localities" element={<ProtectedRoute><LocalityIntelligencePage /></ProtectedRoute>} />
      <Route path="/saved" element={<ProtectedRoute><SavedPropertiesPage /></ProtectedRoute>} />
      <Route path="/compare" element={<ProtectedRoute><PropertyComparisonPage /></ProtectedRoute>} />
      <Route path="/schedule" element={<ProtectedRoute><ScheduleVisitPage /></ProtectedRoute>} />
      <Route path="/messages" element={<ProtectedRoute><AgentCommunicationPage /></ProtectedRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><ProfileSettingsPage /></ProtectedRoute>} />
      <Route path="/insights" element={<ProtectedRoute><LocalityIntelligencePage /></ProtectedRoute>} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
