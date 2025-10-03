import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, LogOut } from "lucide-react";

interface NavbarProps {
  isLoggedIn: boolean;
  userRole?: "student" | "professor";
  onLogout: () => void;
}

const Navbar = ({ isLoggedIn, userRole, onLogout }: NavbarProps) => {
  return (
    <nav className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 transition-opacity hover:opacity-80">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AppointEase
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            {!isLoggedIn ? (
              <>
                <Button asChild variant="ghost">
                  <Link to="/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link to="/register">Register</Link>
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="ghost">
                  <Link to={userRole === "student" ? "/student/dashboard" : "/professor/dashboard"}>
                    Dashboard
                  </Link>
                </Button>
                <Button variant="ghost" onClick={onLogout} className="gap-2">
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
