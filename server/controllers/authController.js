import { User } from "../models/User.js";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

const isProduction = process.env.NODE_ENV === "production";

// Shared cookie configuration
const sessionCookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: "/",
};

// Helper to set authentication cookie
const setSessionCookie = (res, payload) => {
    const token = jwt.sign(payload, JWT_SECRET, {
        expiresIn: "30d",
    });

    res.cookie("token", token, sessionCookieOptions);
};

// Register
export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                error: "Name, email, and password are required",
            });
        }

        const trimmedEmail = email.toLowerCase().trim();

        const existing = await User.findOne({
            email: trimmedEmail,
        });

        if (existing) {
            return res.status(400).json({
                error: "An account with this email already exists",
            });
        }

        const user = await User.create({
            name,
            email: trimmedEmail,
            password,
        });

        setSessionCookie(res, {
            userId: user._id.toString(),
            email: user.email,
        });

        return res.status(201).json({
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            error: "Registration failed",
        });
    }
}

// Login
export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: "Email and password are required",
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim(),
        });

        if (!user) {
            return res.status(401).json({
                error: "Invalid email or password",
            });
        }

        const isValid = await user.comparePassword(password);

        if (!isValid) {
            return res.status(401).json({
                error: "Invalid email or password",
            });
        }

        setSessionCookie(res, {
            userId: user._id.toString(),
            email: user.email,
        });

        return res.status(200).json({
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            error: "Login failed",
        });
    }
}

// Logout
export async function logout(_req, res) {
    res.clearCookie("token", {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        path: "/",
    });

    return res.json({
        success: true,
    });
}

// Get current user
export async function me(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json({
                error: "Not authenticated",
            });
        }

        const user = await User.findById(req.user.userId)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                error: "User not found",
            });
        }

        return res.json({ user });
    } catch (error) {
        console.error("Get current user error:", error);

        return res.status(500).json({
            error: "Failed to retrieve user",
        });
    }
}