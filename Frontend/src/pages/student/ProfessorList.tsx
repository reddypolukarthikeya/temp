import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const ProfessorList = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data - will be replaced with actual API calls
  const professors = [
    { id: 1, name: "Dr. Sarah Smith", department: "Mathematics", email: "s.smith@university.edu", availability: "High" },
    { id: 2, name: "Dr. John Johnson", department: "Physics", email: "j.johnson@university.edu", availability: "Medium" },
    { id: 3, name: "Dr. Emily Davis", department: "Computer Science", email: "e.davis@university.edu", availability: "High" },
    { id: 4, name: "Dr. Michael Brown", department: "Chemistry", email: "m.brown@university.edu", availability: "Low" },
    { id: 5, name: "Dr. Lisa Wilson", department: "Biology", email: "l.wilson@university.edu", availability: "High" },
    { id: 6, name: "Dr. David Martinez", department: "Engineering", email: "d.martinez@university.edu", availability: "Medium" }
  ];

  const filteredProfessors = professors.filter(
    (prof) =>
      prof.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prof.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "High": return "text-green-600";
      case "Medium": return "text-yellow-600";
      case "Low": return "text-red-600";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Browse Professors
        </h1>
        <p className="text-muted-foreground">Find and book appointments with available professors</p>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProfessors.map((professor) => (
          <Card key={professor.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-4 mb-2">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                    {professor.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg">{professor.name}</CardTitle>
                  <CardDescription>{professor.department}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <p className="text-sm font-medium">{professor.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Availability</p>
                <p className={`text-sm font-medium ${getAvailabilityColor(professor.availability)}`}>
                  {professor.availability}
                </p>
              </div>
              <Button asChild className="w-full gap-2">
                <Link to={`/student/professor/${professor.id}`}>
                  <Calendar className="h-4 w-4" />
                  View Schedule
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProfessorList;
