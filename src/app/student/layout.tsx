"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import StudentNavbar from "@/components/layout/StudentNavbar";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [userName, setUserName] = useState("Student");

  useEffect(() => {
    const stored = localStorage.getItem("edu_user");
    if (!stored) {
      router.push("/login");
      return;
    }
    const user = JSON.parse(stored);
    setUserName(user.name);
  }, []);

  return (
    <div style={{ background: "#f5f5f5", minHeight: "100vh" }}>
      <StudentNavbar userName={userName} />
      {children}
    </div>
  );
}
