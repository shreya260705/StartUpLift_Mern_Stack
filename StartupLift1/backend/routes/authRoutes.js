import express from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import {
  verifyEmail,
  login,
  logout,
  forgotPassword,
  resetPassword,
  getProfile,
  register,
  sendOtp,
  verifyOtp,
  resendOtp,
  verifyPhoneLogin
} from "../controllers/authController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", register);
router.get("/verify/:token", verifyEmail);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.post("/firebase-login", verifyPhoneLogin);

// OTP routes for password reset
router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);

// Google Auth Routes - UPDATED with prompt parameter
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "select_account consent", // 👈 ADDED - shows both account selection AND consent screen
    access_type: "offline", // 👈 ADDED
    include_granted_scopes: true // 👈 ADDED // 👈 ADDED - forces account selection every time
  })
);

router.get(
  "/google/callback",
  (req, res, next) => {
    passport.authenticate("google", { session: false }, (err, user, info) => {
      if (err) {
        console.error('Google OAuth error:', err);
        return res.redirect(`${process.env.CLIENT_URL}/login?error=auth_failed`);
      }

      if (!user) {
        let errorType = 'auth_failed';
        if (info && info.message) {
          if (info.message.includes('No account found')) {
            errorType = 'no_account';
          }
        }
        return res.redirect(`${process.env.CLIENT_URL}/login?error=${errorType}`);
      }

      // Generate JWT Token
      const token = jwt.sign(
        {
          id: user._id,
          email: user.email,
          role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      // Redirect to frontend callback with token
      return res.redirect(`${process.env.CLIENT_URL}/auth/callback?token=${token}`);

    })(req, res, next);
  }
);

// Authentication status and session routes
router.get("/user", (req, res) => {
  if (req.user) {
    res.json({
      user: req.user,
      message: "User authenticated via session"
    });
  } else {
    res.status(401).json({
      message: "Not authenticated via session"
    });
  }
});

// Check session authentication (for Google OAuth)
router.get("/session-check", (req, res) => {
  console.log('Session check - User:', req.user);
  if (req.user) {
    res.json({
      success: true,
      user: req.user,
      message: "User authenticated via session"
    });
  } else {
    res.status(401).json({
      success: false,
      message: "No active session"
    });
  }
});

// Check token authentication (for email/password login)
router.get("/token-check", async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided"
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found"
      });
    }

    res.json({
      success: true,
      user: user,
      authMethod: 'token'
    });

  } catch (error) {
    console.error('Token check error:', error);
    res.status(401).json({
      success: false,
      message: "Invalid token"
    });
  }
});

// Universal auth status check (tries both methods)
router.get("/auth-status", async (req, res) => {
  try {
    // First try session (Google OAuth)
    if (req.user) {
      return res.json({
        success: true,
        user: req.user,
        authMethod: 'session'
      });
    }

    // Then try token (email/password)
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-password');
        if (user) {
          return res.json({
            success: true,
            user: user,
            authMethod: 'token'
          });
        }
      } catch (tokenError) {
        console.log('Token validation failed:', tokenError.message);
        // Continue to return not authenticated
      }
    }

    res.status(401).json({
      success: false,
      message: "Not authenticated"
    });

  } catch (error) {
    console.error('Auth status error:', error);
    res.status(500).json({
      success: false,
      message: "Authentication check failed"
    });
  }
});

// Protected routes (must come after public routes)
router.get("/me", protect, getProfile);

// Update Profile
router.put("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update fields
    user.name = req.body.name || user.name;
    user.avatar = req.body.avatar || user.avatar;
    user.bio = req.body.bio || user.bio;
    user.phone = req.body.phone || user.phone;
    user.jobTitle = req.body.jobTitle || user.jobTitle;
    user.company = req.body.company || user.company;
    user.expertise = req.body.expertise || user.expertise;
    user.yearsExperience = req.body.yearsExperience || user.yearsExperience;
    user.linkedin = req.body.linkedin || user.linkedin;


    // Save
    const updatedUser = await user.save();

    res.json({
      success: true,
      user: updatedUser,
      message: "Profile updated successfully"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin route
router.get("/admin-dashboard", protect, authorizeRoles("Admin"), (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.name}` });
});

// Logout routes (handle both session and token logout)
router.post("/logout", (req, res) => {
  // For session-based auth (Google OAuth)
  req.logout((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).json({ success: false, message: "Logout failed" });
    }

    // Clear session cookie
    req.session.destroy((err) => {
      if (err) {
        console.error('Session destruction error:', err);
      }
      res.clearCookie("connect.sid");

      // For token-based auth, the frontend will clear the token
      res.status(200).json({
        success: true,
        message: "Logged out successfully"
      });
    });
  });
});

// Google logout (legacy route, can be removed if not used)
router.get("/google/logout", (req, res) => {
  req.logout((err) => {
    if (err) return res.status(500).json({ message: "Logout error" });
    res.redirect(`${process.env.CLIENT_URL}/login`);
  });
});

export default router;