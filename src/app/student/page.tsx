"use client";
import HeroBanner from "@/components/layout/HeroBanner";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import AssignmentCard from "@/components/student/AssignmentCard";
import CourseCard from "@/components/student/CourseCard";
import DocumentCard from "@/components/student/DocumentCard";
import ResourceGrid from "@/components/student/ResourceGrid";
import UpcomingClass from "@/components/student/UpcomingClass";
import StudentRequestCard from "@/components/student/StudentRequestCard";
import { Assignment } from "@/types";

export default function StudentDashboard() {
  const assignments: Assignment[] = [
    { _id: "1", title: "Submit Data Structures Assignment – Binary Trees", tags: ["CS301","Assignment","Due Soon"], done: false, dueDate: "02/05/2025", studentId: "" },
    { _id: "2", title: "Complete DBMS Lab Report – ER Diagrams and Normalization", tags: ["CS302","Lab Report","Submitted"], done: true, dueDate: "30/04/2025", studentId: "" },
    { _id: "3", title: "Prepare presentation slides for Software Engineering project", tags: ["CS401","Project","In Progress"], done: false, dueDate: "05/05/2025", studentId: "" },
  ];

  const courses = [
    { icon: "💻", name: "Data Structures & Algo", color: "#fff3e0" },
    { icon: "🗄️", name: "Database Management", color: "#e8f5e9" },
    { icon: "🌐", name: "Computer Networks", color: "#e3f2fd" },
    { icon: "📱", name: "Mobile App Development", color: "#fce4ec" },
  ];

  const documents = [
    { icon: "📄", name: "Semester Syllabus.pdf", bg: "#ffeaea" },
    { icon: "📅", name: "Exam Schedule.pdf", bg: "#eaffea" },
    { icon: "🔬", name: "Lab Manual CS302.pdf", bg: "#eaf0ff" },
    { icon: "📋", name: "Project Guidelines.pdf", bg: "#fff5ea" },
  ];

  return (
    <div>
      <HeroBanner
        title="Welcome to Student Portal! 🎓"
        gradient="linear-gradient(135deg, #c8f08f, #a8e063)"
        textColor="#1a2e05"
        searchPlaceholder="Search lectures, assignments, library resources..."
      />

      <div style={{ padding: "32px", maxWidth: "1600px", margin: "0 auto" }}>
        {/* Top Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20, marginBottom: 20 }}>
          {/* Left - My Assignments */}
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1a1a1a", margin: 0 }}>My Assignments</h2>
              <span style={{ fontSize: 20 }}>✓</span>
            </div>
            <AssignmentCard assignments={assignments} />
            <Button variant="ghost" color="#7dc443" style={{ marginTop: 12 }}>
              + Add new Assignment
            </Button>
          </Card>

          {/* Right - Study Resources */}
          <Card>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1a1a1a", margin: "0 0 16px" }}>Study Resources</h2>
            <ResourceGrid />
          </Card>
        </div>

        {/* Bottom Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 320px", gap: 20 }}>
          {/* Latest Documents */}
          <Card>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1a1a1a", margin: "0 0 16px" }}>Latest Documents</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
              {documents.map((doc) => (
                <DocumentCard key={doc.name} icon={doc.icon} name={doc.name} bgColor={doc.bg} />
              ))}
            </div>
            <Button variant="ghost" color="#7dc443">
              View all
            </Button>
          </Card>

          {/* My Courses */}
          <Card>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1a1a1a", margin: "0 0 16px" }}>My Courses</h2>
            {courses.map((course) => (
              <CourseCard key={course.name} icon={course.icon} name={course.name} color={course.color} />
            ))}
            <Button variant="ghost" color="#7dc443" style={{ marginTop: 8 }}>
              View all
            </Button>
          </Card>

          {/* Right Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Card>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1a1a1a", margin: "0 0 16px" }}>Upcoming Classes</h3>
              <UpcomingClass month="MAY" day="02" title="DBMS Lab – Practical" time="10:00–12:00" />
              <Button variant="ghost" color="#7dc443" style={{ marginTop: 12 }}>
                View all
              </Button>
            </Card>
            <StudentRequestCard />
          </div>
        </div>
      </div>
    </div>
  );
}
