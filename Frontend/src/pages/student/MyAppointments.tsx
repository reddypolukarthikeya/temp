import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock, User, MapPin } from "lucide-react";
import { toast } from "sonner";

const MyAppointments = () => {
  // Mock data - will be replaced with actual API calls
  const upcomingAppointments = [
    {
      id: 1,
      professor: "Dr. Sarah Smith",
      department: "Mathematics",
      date: "2024-01-15",
      time: "10:00 AM",
      duration: "30 min",
      location: "Building A, Room 305",
      status: "confirmed"
    },
    {
      id: 2,
      professor: "Dr. John Johnson",
      department: "Physics",
      date: "2024-01-16",
      time: "2:00 PM",
      duration: "30 min",
      location: "Building B, Room 201",
      status: "confirmed"
    }
  ];

  const pastAppointments = [
    {
      id: 3,
      professor: "Dr. Emily Davis",
      department: "Computer Science",
      date: "2024-01-10",
      time: "11:00 AM",
      duration: "30 min",
      location: "Building C, Room 105",
      status: "completed"
    }
  ];

  const handleCancel = (id: number) => {
    toast.success("Appointment cancelled successfully");
  };

  const AppointmentCard = ({ appointment, showCancel = false }: { appointment: typeof upcomingAppointments[0], showCancel?: boolean }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div className="space-y-3 flex-1">
            <div>
              <h3 className="font-semibold text-lg mb-1">{appointment.professor}</h3>
              <p className="text-sm text-muted-foreground">{appointment.department}</p>
            </div>
            
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-primary" />
                <span>{new Date(appointment.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span>{appointment.time} ({appointment.duration})</span>
              </div>
              <div className="flex items-center gap-2 text-sm sm:col-span-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{appointment.location}</span>
              </div>
            </div>

            <Badge variant={appointment.status === "completed" ? "secondary" : "default"}>
              {appointment.status}
            </Badge>
          </div>

          {showCancel && (
            <div className="flex items-center">
              <Button 
                variant="destructive" 
                onClick={() => handleCancel(appointment.id)}
              >
                Cancel
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          My Appointments
        </h1>
        <p className="text-muted-foreground">View and manage your scheduled appointments</p>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingAppointments.length > 0 ? (
            upcomingAppointments.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} showCancel />
            ))
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No upcoming appointments</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastAppointments.length > 0 ? (
            pastAppointments.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No past appointments</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MyAppointments;
