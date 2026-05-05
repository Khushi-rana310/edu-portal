"use client";
import { useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [role, setRole] = useState<"student" | "teacher">("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [enrollmentNumber, setEnrollmentNumber] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [department, setDepartment] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pendingApproval, setPendingApproval] = useState(false);
  const [successStudent, setSuccessStudent] = useState(false);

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

  const labelStyle: CSSProperties = {
    fontSize: 12,
    fontWeight: 700,
    color: "#555",
    display: "block",
    marginBottom: 4,
  };

  const handleSubmit = async () => {
    setError("");
    if (!name.trim()) {
      setError("Full name is required");
      return;
    }
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    if (!password.trim()) {
      setError("Password is required");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (role === "student" && !enrollmentNumber.trim()) {
      setError("Enrollment number is required");
      return;
    }
    if (role === "teacher" && !employeeId.trim()) {
      setError("Employee ID is required");
      return;
    }

    setLoading(true);

    try {
      const body: any = {
        name,
        email,
        password,
        role,
      };

      if (role === "student") {
        body.enrollmentNumber = enrollmentNumber;
      } else {
        body.employeeId = employeeId;
        body.department = department;
      }

      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      if (data.pending) {
        setPendingApproval(true);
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
        setSuccessStudent(true);
        setTimeout(() => {
          router.push("/student");
        }, 1400);
      }
    } catch (err: any) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  if (pendingApproval) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f5f5f5",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: 20,
            padding: 48,
            maxWidth: 480,
            width: "100%",
            textAlign: "center",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ fontSize: 64, marginBottom: 16 }}>⏳</div>
          <h2
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: "#111",
              margin: "0 0 12px",
            }}
          >
            Application Submitted!
          </h2>
          <p
            style={{
              fontSize: 15,
              color: "#666",
              lineHeight: 1.7,
              margin: "0 0 24px",
            }}
          >
            Your faculty account request has been submitted for admin
            approval. You will be able to login once the admin approves your
            account.
          </p>
          <div
            style={{
              background: "#fffbeb",
              border: "1px solid #fcd34d",
              borderRadius: 10,
              padding: "12px 16px",
              marginBottom: 28,
              fontSize: 13,
              color: "#92400e",
            }}
          >
            📧 Please check your email for updates on your application status.
          </div>
          <Link
            href="/login"
            style={{
              display: "inline-block",
              background: "#4fa3e0",
              color: "#fff",
              padding: "12px 32px",
              borderRadius: 12,
              fontWeight: 700,
              fontSize: 15,
              textDecoration: "none",
            }}
          >
            Back to Login
          </Link>
        </div>
      </div>
    );
  }

  if (successStudent) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f5f5f5",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: 20,
            padding: 48,
            maxWidth: 400,
            textAlign: "center",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>
          <h2
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: "#111",
              margin: "0 0 8px",
            }}
          >
            Account Created!
          </h2>
          <p style={{ color: "#666", fontSize: 14 }}>
            Redirecting you to your dashboard...
          </p>
        </div>
      </div>
    );
  }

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
              fontSize: 34,
              fontWeight: 900,
              color: "#0a2940",
              margin: "0 0 16px",
              lineHeight: 1.15,
            }}
          >
            Join Us! 🎓
          </h2>
          <p
            style={{
              fontSize: 15,
              color: "#2a5a20",
              maxWidth: 320,
              lineHeight: 1.6,
              margin: "0 auto",
            }}
          >
            Create your account and start your academic journey on Campus
            Portal.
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
            {["📚 Courses", "✅ Tasks", "📊 Grades", "🗓️ Schedule"].map((item) => (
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
          width: 480,
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 48px",
          overflowY: "auto",
        }}
      >
        <div style={{ width: "100%", maxWidth: 380 }}>
          <h2
            style={{
              fontSize: 26,
              fontWeight: 900,
              color: "#111",
              margin: "0 0 8px",
            }}
          >
            Create Account
          </h2>
          <p style={{ color: "#888", fontSize: 14, marginBottom: 24 }}>
            Join Campus Portal today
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
                  padding: "10px 0",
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

          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              style={inputStyle}
            />
          </div>

          {role === "student" && (
            <div style={{ marginBottom: 14 }}>
              <label style={labelStyle}>Enrollment Number</label>
              <input
                type="text"
                value={enrollmentNumber}
                onChange={(e) => setEnrollmentNumber(e.target.value)}
                placeholder="e.g. 2024CS001"
                style={inputStyle}
              />
            </div>
          )}

          {role === "teacher" && (
            <>
              <div style={{ marginBottom: 14 }}>
                <label style={labelStyle}>Employee ID</label>
                <input
                  type="text"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="e.g. FAC2024001"
                  style={inputStyle}
                />
              </div>

              <div style={{ marginBottom: 14 }}>
                <label style={labelStyle}>Department</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="e.g. Computer Science"
                  style={inputStyle}
                />
              </div>
            </>
          )}

          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>Password</label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
                style={{ ...inputStyle, paddingRight: 50 }}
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
            onClick={handleSubmit}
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
            }}
          >
            {loading ? "Creating Account..." : "Create Account →"}
          </button>

          <p
            style={{
              textAlign: "center",
              marginTop: 20,
              fontSize: 13,
              color: "#888",
            }}
          >
            Already have an account?{" "}
            <Link
              href="/login"
              style={{
                color: accentColor,
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
