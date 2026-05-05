"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TeacherNavbar from "@/components/layout/TeacherNavbar";

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [userName, setUserName] = useState("Teacher");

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
      <TeacherNavbar userName={userName} />
      {children}
    </div>
  );
}
