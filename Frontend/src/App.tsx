import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Index from "./pages/Index";
import Register from "./pages/Register";
import Login from "./pages/Login";
import StudentDashboard from "./pages/student/StudentDashboard";
import ProfessorList from "./pages/student/ProfessorList";
import ProfessorProfile from "./pages/student/ProfessorProfile";
import MyAppointments from "./pages/student/MyAppointments";
import ProfessorDashboard from "./pages/professor/ProfessorDashboard";
import SetAvailability from "./pages/professor/SetAvailability";
import ProfessorAppointments from "./pages/professor/ProfessorAppointments";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<"student" | "professor" | undefined>();

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(undefined);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Navbar isLoggedIn={isLoggedIn} userRole={userRole} onLogout={handleLogout} />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                
                {/* Student Routes */}
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/professors" element={<ProfessorList />} />
                <Route path="/student/professor/:professorId" element={<ProfessorProfile />} />
                <Route path="/student/appointments" element={<MyAppointments />} />
                
                {/* Professor Routes */}
                <Route path="/professor/dashboard" element={<ProfessorDashboard />} />
                <Route path="/professor/availability" element={<SetAvailability />} />
                <Route path="/professor/appointments" element={<ProfessorAppointments />} />
                
                {/* Catch-all route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
