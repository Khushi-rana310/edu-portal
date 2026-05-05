"use client";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem("edu_user");
    if (!userStr) {
      router.push("/login");
      return;
    }

    const userData = JSON.parse(userStr);
    if (userData.role !== "admin") {
      router.push("/login");
      return;
    }

    setUser(userData);
    setLoading(false);
  }, [router]);

  if (loading) return <div>Loading...</div>;
  if (!user) return null;

  const navLinks = [
    { href: "/admin", label: "🏠 Dashboard" },
    { href: "/admin/users", label: "👥 All Users" },
    { href: "/admin/faculty-requests", label: "👨‍🏫 Faculty Requests" },
    { href: "/admin/courses", label: "📚 Courses" },
    { href: "/admin/reports", label: "📊 Reports" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("edu_user");
    router.push("/login");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div
        style={{
          width: 240,
          background: "#1a1a2e",
          color: "white",
          padding: "32px 24px",
          position: "fixed",
          height: "100vh",
          overflowY: "auto",
        }}
      >
        <h1 style={{ fontSize: 16, fontWeight: 900, margin: "0 0 40px", letterSpacing: -0.5 }}>
          CAMPUS PORTAL
        </h1>

        <nav style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 40 }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                color: "white",
                textDecoration: "none",
                padding: "12px 16px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 500,
                transition: "all 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "12px 16px",
            borderRadius: 8,
            border: "none",
            background: "#7dc443",
            color: "white",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            marginTop: "auto",
          }}
        >
          ⬅ Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: 240, flex: 1, background: "#f5f5f5", minHeight: "100vh", padding: 32 }}>
        {children}
      </div>
    </div>
  );
}
