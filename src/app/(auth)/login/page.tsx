"use client";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"student" | "teacher">("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isStudent = role === "student";
  const accentColor = isStudent ? "#7dc443" : "#4fa3e0";
  const gradientBg = isStudent
    ? "linear-gradient(135deg, #c8f08f, #a8e063)"
    : "linear-gradient(135deg, #a8d8f0, #7ec8e3)";

  const inputStyle: CSSProperties = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 10,
    fontSize: 14,
    border: "1.5px solid #e8e8e8",
    outline: "none",
    fontFamily: "inherit",
    color: "#333",
    boxSizing: "border-box",
    marginTop: 4,
  };

  const handleLogin = async () => {
    setError("");
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    if (!password.trim()) {
      setError("Password is required");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Invalid email or password");
        return;
      }

      if (data.token && data.user) {
        localStorage.setItem(
          "edu_user",
          JSON.stringify({
            token: data.token,
            id: data.user.id,
            name: data.user.name,
            role: data.user.role,
          })
        );

        const dest =
          data.user.role === "admin"
            ? "/admin"
            : data.user.role === "teacher"
            ? "/teacher"
            : "/student";
        router.push(dest);
      }
    } catch (err: any) {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div
        style={{
          flex: 1,
          background: gradientBg,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 48,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {[240, 180, 300, 140].map((size, index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              borderRadius: "50%",
              border: "2px solid rgba(255,255,255,0.4)",
              width: size,
              height: size,
              top: ["-60px", "40%", "60%", "10%"][index],
              left: ["-60px", "-40px", "60%", "70%"][index],
            }}
          />
        ))}

        <div style={{ position: "relative", textAlign: "center", zIndex: 1 }}>
          <div
            style={{
              border: "3px solid #111",
              borderRadius: 10,
              padding: "8px 16px",
              fontWeight: 900,
              fontSize: 18,
              letterSpacing: 2,
              display: "inline-block",
              marginBottom: 32,
              background: "rgba(255,255,255,0.75)",
            }}
          >
            CAMPUS PORTAL
          </div>
          <h2
            style={{
              fontSize: 36,
              fontWeight: 900,
              color: "#0a2940",
              margin: "0 0 16px",
              lineHeight: 1.1,
            }}
          >
            Your Learning
            <br />
            Hub Awaits 🎓
          </h2>
          <p
            style={{
              fontSize: 15,
              color: "#2a5a20",
              maxWidth: 300,
              lineHeight: 1.6,
              margin: "0 auto",
            }}
          >
            Manage assignments, track grades, collaborate on projects, and unlock
            your full potential.
          </p>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              marginTop: 32,
              flexWrap: "wrap",
            }}
          >
            {["📚 Courses", "✅ Tasks", "📊 Grades", "🚀 Projects"].map((item) => (
              <div
                key={item}
                style={{
                  background: "rgba(255,255,255,0.65)",
                  borderRadius: 12,
                  padding: "10px 14px",
                  minWidth: 110,
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 20, marginBottom: 6 }}>
                  {item.split(" ")[0]}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#0a2940",
                  }}
                >
                  {item.split(" ")[1]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          width: 460,
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 48,
        }}
      >
        <div style={{ width: "100%", maxWidth: 360 }}>
          <h2
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: "#111",
              margin: "0 0 8px",
            }}
          >
            Welcome back!
          </h2>
          <p style={{ color: "#888", fontSize: 14, marginBottom: 28 }}>
            Sign in to your campus portal
          </p>

          <div
            style={{
              display: "flex",
              background: "#f5f5f5",
              borderRadius: 12,
              padding: 4,
              marginBottom: 24,
            }}
          >
            {(["student", "teacher"] as const).map((value) => (
              <button
                key={value}
                onClick={() => {
                  setRole(value);
                  setError("");
                }}
                style={{
                  flex: 1,
                  padding: "9px 0",
                  borderRadius: 9,
                  border: "none",
                  cursor: "pointer",
                  background: role === value ? "#fff" : "transparent",
                  boxShadow:
                    role === value ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
                  fontWeight: 700,
                  fontSize: 13,
                  color: role === value ? "#111" : "#888",
                  fontFamily: "inherit",
                }}
              >
                {value === "student" ? "🎓 Student" : "👨‍🏫 Faculty"}
              </button>
            ))}
          </div>

          <div
            style={{
              background: "#f0fdf4",
              border: "1px solid #bbf7d0",
              borderRadius: 8,
              padding: "8px 12px",
              marginBottom: 18,
              fontSize: 12,
              color: "#166534",
            }}
          >
            💡 Admin? Use admin@campusportal.com with your admin password
          </div>

          <div style={{ marginBottom: 14 }}>
            <label
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#555",
                display: "block",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="you@university.edu"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#555",
                display: "block",
              }}
            >
              Password
            </label>
            <div style={{ position: "relative", marginTop: 4 }}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="••••••••"
                style={{ ...inputStyle, paddingRight: 50, marginTop: 0 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                style={{
                  position: "absolute",
                  right: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#aaa",
                  fontSize: 13,
                  fontFamily: "inherit",
                  padding: "4px 6px",
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <div
              style={{
                background: "#fef2f2",
                border: "1px solid #fca5a5",
                borderRadius: 10,
                padding: "10px 14px",
                marginBottom: 16,
                fontSize: 13,
                color: "#dc2626",
              }}
            >
              {error}
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            style={{
              width: "100%",
              padding: "13px 0",
              borderRadius: 12,
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              background: loading
                ? "#ccc"
                : isStudent
                ? "linear-gradient(135deg, #7dc443, #a8e063)"
                : "linear-gradient(135deg, #4fa3e0, #7ec8e3)",
              color: "#fff",
              fontWeight: 800,
              fontSize: 15,
              fontFamily: "inherit",
              boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {loading ? "Signing In..." : "Sign In →"}
          </button>

          <p
            style={{
              textAlign: "center",
              marginTop: 20,
              fontSize: 13,
              color: "#888",
            }}
          >
            Don't have an account?{" "}
            <Link
              href="/signup"
              style={{
                color: accentColor,
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
