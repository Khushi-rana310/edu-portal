import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import FacultyRequest from "@/models/FacultyRequest";
import { signToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    let body: any;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request format" },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      password,
      role,
      enrollmentNumber,
      employeeId,
      department,
    } = body;

    if (!name?.trim()) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    if (!email?.trim()) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }
    if (!password || password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }
    if (!role || !["student", "teacher"].includes(role)) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 });
    }

    try {
      await connectDB();
    } catch (dbErr: any) {
      console.error("DB connection error:", dbErr.message);
      return NextResponse.json(
        {
          error:
            "Database connection failed. Check MONGODB_URI in .env.local",
        },
        { status: 500 }
      );
    }

    const emailLower = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: emailLower });
    if (existingUser) {
      return NextResponse.json(
        {
          error: "This email is already registered. Please login.",
        },
        { status: 409 }
      );
    }

    const existingRequest = await FacultyRequest.findOne({ email: emailLower });
    if (existingRequest) {
      return NextResponse.json(
        {
          error:
            "A faculty application with this email already exists.",
        },
        { status: 409 }
      );
    }

    const hashed = await bcrypt.hash(password, 12);

    if (role === "teacher") {
      if (!employeeId?.trim()) {
        return NextResponse.json(
          { error: "Employee ID is required for faculty" },
          { status: 400 }
        );
      }

      await FacultyRequest.create({
        name: name.trim(),
        email: emailLower,
        employeeId: employeeId.trim(),
        department: department?.trim() || "",
        password: hashed,
        status: "pending",
      });

      return NextResponse.json(
        {
          pending: true,
          message:
            "Your faculty application has been submitted. Await admin approval.",
        },
        { status: 201 }
      );
    }

    const user = await User.create({
      name: name.trim(),
      email: emailLower,
      password: hashed,
      role: "student",
      enrollmentNumber: enrollmentNumber?.trim() || "",
    });

    const token = signToken({
      id: user._id.toString(),
      role: user.role,
      name: user.name,
    });

    return NextResponse.json(
      {
        token,
        user: {
          id: user._id.toString(),
          name: user.name,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Signup route error:", err);
    if (err.code === 11000) {
      return NextResponse.json(
        { error: "This email is already registered." },
        { status: 409 }
      );
    }
    if (err.name === "ValidationError") {
      const msg = Object.values(err.errors)
        .map((e: any) => e.message)
        .join(", ");
      return NextResponse.json({ error: msg }, { status: 400 });
    }
    return NextResponse.json(
      { error: err.message || "Internal server error" },
      { status: 500 }
    );
  }
}
