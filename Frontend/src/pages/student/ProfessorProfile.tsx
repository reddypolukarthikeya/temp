import { useState } from "react";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Mail, BookOpen, Clock } from "lucide-react";
import { toast } from "sonner";

const ProfessorProfile = () => {
  const { professorId } = useParams();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  // Mock data - will be replaced with actual API calls
  const professor = {
    id: professorId,
    name: "Dr. Sarah Smith",
    department: "Mathematics",
    email: "s.smith@university.edu",
    bio: "Professor of Advanced Mathematics with 15 years of teaching experience. Specializing in Calculus, Linear Algebra, and Applied Mathematics.",
    office: "Building A, Room 305"
  };

  const availableSlots = [
    { id: 1, date: "2024-01-15", time: "10:00 AM", duration: "30 min" },
    { id: 2, date: "2024-01-15", time: "11:00 AM", duration: "30 min" },
    { id: 3, date: "2024-01-15", time: "2:00 PM", duration: "30 min" },
    { id: 4, date: "2024-01-16", time: "9:00 AM", duration: "30 min" },
    { id: 5, date: "2024-01-16", time: "10:30 AM", duration: "30 min" },
    { id: 6, date: "2024-01-16", time: "3:00 PM", duration: "30 min" }
  ];

  const handleBooking = () => {
    if (!selectedSlot) {
      toast.error("Please select a time slot");
      return;
    }
    toast.success("Appointment booked successfully!");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="text-center">
              <Avatar className="h-24 w-24 mx-auto mb-4">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl font-semibold">
                  {professor.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-2xl">{professor.name}</CardTitle>
              <CardDescription>{professor.department}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{professor.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <span>{professor.office}</span>
              </div>
              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-2">About</p>
                <p className="text-sm">{professor.bio}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Available Time Slots
              </CardTitle>
              <CardDescription>Select a time slot to book your appointment</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                {Object.entries(
                  availableSlots.reduce((acc, slot) => {
                    if (!acc[slot.date]) acc[slot.date] = [];
                    acc[slot.date].push(slot);
                    return acc;
                  }, {} as Record<string, typeof availableSlots>)
                ).map(([date, slots]) => (
                  <div key={date}>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      {new Date(date).toLocaleDateString("en-US", { 
                        weekday: "long", 
                        year: "numeric", 
                        month: "long", 
                        day: "numeric" 
                      })}
                    </h3>
                    <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                      {slots.map((slot) => (
                        <button
                          key={slot.id}
                          onClick={() => setSelectedSlot(`${slot.date}-${slot.time}`)}
                          className={`p-3 rounded-lg border-2 text-left transition-all hover:shadow-md ${
                            selectedSlot === `${slot.date}-${slot.time}`
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Clock className="h-3 w-3 text-primary" />
                            <span className="font-medium">{slot.time}</span>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {slot.duration}
                          </Badge>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t">
                <Button 
                  onClick={handleBooking} 
                  className="w-full"
                  disabled={!selectedSlot}
                >
                  Book Appointment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProfessorProfile;
