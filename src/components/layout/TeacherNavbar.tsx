"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Avatar from "@/components/ui/Avatar";

interface TeacherNavbarProps {
  userName: string;
}

export default function TeacherNavbar({ userName }: TeacherNavbarProps) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("edu_user");
    router.push("/login");
  };

  return (
    <nav style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 32px", background: "#fff", borderBottom: "1px solid #eee",
      position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
    }}>
      <div style={{ border: "2px solid #111", borderRadius: 6, padding: "4px 10px", fontWeight: 900, fontSize: 13, letterSpacing: 1 }}>
        CAMPUS PORTAL
      </div>
      <div style={{ display: "flex", gap: 32 }}>
        {[["Courses", "/teacher/courses"], ["Assignments", "/teacher/assignments"], ["Reports", "/teacher/reports"], ["Research", "/teacher/resources"]].map(([label, href]) => (
          <Link key={label} href={href} style={{ fontSize: 14, fontWeight: 500, color: "#333", textDecoration: "none" }}>
            {label}
          </Link>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => router.push("/student")} style={{ fontSize: 12, background: "#e8f4ff", border: "1px solid #b0d8f5", borderRadius: 8, padding: "5px 12px", color: "#1a5a8a", fontWeight: 600, fontFamily: "inherit" }}>
          Switch to Student
        </button>
        <div style={{ position: "relative", cursor: "pointer" }}>
          <span style={{ fontSize: 20 }}>🔔</span>
          <span style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, background: "#f43f5e", borderRadius: "50%", border: "2px solid #fff", display: "block" }} />
        </div>
        <Avatar name={userName} size={36} color="#7dc443" />
        <button onClick={handleLogout} style={{ background: "none", border: "none", cursor: "pointer", color: "#999", fontSize: 13, fontFamily: "inherit" }}>
          ⬅ Logout
        </button>
      </div>
    </nav>
  );
}
