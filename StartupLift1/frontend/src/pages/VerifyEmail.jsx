import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";
import Logo from "../assets/Logo.svg";

export default function VerifyEmail() {
  const { token } = useParams(); // undefined if route is /verify-email
  const [status, setStatus] = useState("loading"); // loading | success | error | info

  useEffect(() => {
    const verify = async () => {
      if (!token) {
        setStatus("info"); // no token, just show "check your email" message
        return;
      }

      try {
        const response = await axiosInstance.get(`/auth/verify/${token}`);
        toast.success(response.data.message || "Email verified successfully!");
        setStatus("success");
      } catch (err) {
        console.error("Email verification error:", err);
        toast.error(err.response?.data?.message || "Verification failed!");
        setStatus("error");
      }
    };

    verify();
  }, [token]);

  const renderContent = () => {
    switch (status) {
      case "loading":
        return <p className="text-[var(--text-primary)]/60">Verifying your email...</p>;
      case "success":
        return (
          <div>
            <h2 className="text-2xl font-semibold text-green-500 mb-2">
              Email Verified!
            </h2>
            <p className="text-[var(--text-primary)]/60 mb-4">
              You can now <Link to="/login" className="text-[var(--color-primary)] font-semibold hover:underline">login</Link>.
            </p>
          </div>
        );
      case "error":
        return (
          <div>
            <h2 className="text-2xl font-semibold text-red-500 mb-2">
              Verification Failed
            </h2>
            <p className="text-[var(--text-primary)]/60">
              The link may be expired or invalid. Please try signing up again.
            </p>
          </div>
        );
      case "info":
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-2">
              Check Your Email
            </h2>
            <p className="text-[var(--text-primary)]/60">
              A verification email has been sent to your registered email address. Please click the link to verify your account before logging in.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex items-center justify-center p-4 sm:p-6 transition-colors duration-300 overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[var(--color-primary)]/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[var(--color-secondary)]/5 blur-[100px] rounded-full"></div>
      </div>

      <Link
        to="/"
        className="absolute top-4 sm:top-8 left-4 sm:left-8 flex items-center gap-2 sm:gap-3 z-20 group transition-transform hover:scale-105"
      >
        <img src={Logo} alt="StartupLift" className="w-7 h-7 sm:w-9 sm:h-9" />
        <span className="text-base sm:text-lg font-medium text-[var(--text-primary)]">
          Startup<span className="text-[var(--color-primary)]">Lift</span>
        </span>
      </Link>

      <div className="max-w-md w-full bg-[var(--bg-primary)]/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl text-center relative z-10">
        {renderContent()}
      </div>
    </div>
  );
}
