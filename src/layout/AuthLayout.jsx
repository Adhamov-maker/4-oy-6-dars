import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function AuthLayout() {
  const token = localStorage.getItem("token");

  if (token) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="auth-split-layout">
      <div className="auth-left">
        <Outlet />
      </div>

      <div className="auth-right">
        <div className="auth-art-wrap">
          <div className="auth-art-card">
            <svg
              className="auth-art-svg"
              viewBox="0 0 360 360"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="bgGrad" x1="0" y1="0" x2="360" y2="360" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="50%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#F5B7D2" />
                </linearGradient>
                <linearGradient id="wave1" x1="0" y1="180" x2="360" y2="360" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#FBCFE8" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="wave2" x1="0" y1="210" x2="220" y2="360" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity="0.85" />
                </linearGradient>
                <linearGradient id="lockBody" x1="215" y1="185" x2="275" y2="255" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
              </defs>

              <rect width="360" height="360" rx="24" fill="url(#bgGrad)" />
              <path
                d="M275 0C235 65 255 155 310 195C335 213 350 218 360 220V0H275Z"
                fill="#DDD6FE"
                fillOpacity="0.45"
              />
              <path
                d="M0 245C60 195 145 190 215 225C275 255 320 265 360 250V360H0V245Z"
                fill="url(#wave1)"
              />
              <path
                d="M0 195C45 200 85 245 135 295C165 325 200 345 245 360H0V195Z"
                fill="url(#wave2)"
              />

              {/* White input pill graphic */}
              <rect x="115" y="216" width="128" height="24" rx="12" fill="#FFFFFF" fillOpacity="0.95" />
              <circle cx="135" cy="228" r="3" fill="#CBD5E1" />
              <circle cx="147" cy="228" r="3" fill="#CBD5E1" />
              <circle cx="159" cy="228" r="3" fill="#CBD5E1" />
              <circle cx="171" cy="228" r="3" fill="#CBD5E1" />
              <circle cx="183" cy="228" r="3" fill="#CBD5E1" />

              {/* Floating shield badges */}
              <g transform="translate(216 122) rotate(-14)">
                <rect width="20" height="22" rx="6" fill="#7C3AED" fillOpacity="0.85" />
                <path d="M10 5L14.5 7.5V11.5C14.5 14 12.6 16 10 17C7.4 16 5.5 14 5.5 11.5V7.5L10 5Z" fill="#EDE9FE" />
              </g>
              <g transform="translate(262 128) rotate(12)">
                <rect width="24" height="26" rx="7" fill="#6D28D9" fillOpacity="0.9" />
                <path d="M12 6L17.5 9V13.8C17.5 16.8 15.2 19.3 12 20.5C8.8 19.3 6.5 16.8 6.5 13.8V9L12 6Z" fill="#DDD6FE" />
              </g>

              {/* 3D-style padlock */}
              <g transform="translate(218 164) rotate(16)">
                <path
                  d="M15 26V16C15 7.7 21.7 1 30 1C38.3 1 45 7.7 45 16V26"
                  stroke="#EDE9FE"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <rect x="4" y="24" width="52" height="52" rx="14" fill="url(#lockBody)" />
                <rect x="8" y="28" width="44" height="44" rx="11" stroke="#A78BFA" strokeOpacity="0.45" strokeWidth="1.5" />
                <circle cx="30" cy="46" r="5" fill="#EDE9FE" />
                <rect x="27.8" y="48" width="4.4" height="12" rx="2.2" fill="#EDE9FE" />
              </g>
            </svg>
          </div>

          <h2>Start Your Journey</h2>
          <p>Join thousands of creators sharing their stories on Blogify</p>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
