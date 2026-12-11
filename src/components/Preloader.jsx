import { useEffect, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import "./Preloader.css";

const messages = [
  "Initializing Portfolio...",
  "Loading Components...",
  "Preparing Experience...",
  "Welcome to My Portfolio.",
];

export default function Preloader({ onReveal, onDone }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const duration = 2600;

    let startTime = null;
    let frame;
    let finishTimer;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const elapsed = timestamp - startTime;

      const value = Math.min(100, Math.round((elapsed / duration) * 100));

      setProgress(value);

      if (value < 100) {
        frame = requestAnimationFrame(animate);
      } else {
        onReveal?.();

        setIsExiting(true);

        finishTimer = setTimeout(() => {
          onDone?.();
        }, 650);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(finishTimer);
    };
  }, [onReveal, onDone]);

  const activeMessage = Math.min(
    Math.floor(progress / 25),
    messages.length - 1,
  );

  return (
    <Box
      className={`preloader-screen fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-[#080808] text-white ${
        isExiting ? "preloader-exit" : ""
      }`}
    >
      {/* Background Effects */}
      <div className="preloader-grid" />
      <div className="preloader-glow" />
      <div className="preloader-particles" />

      {/* Main Content */}
      <Box className="preloader-content relative z-[2] w-[90%] max-w-[620px] text-center">
        {/* Brand */}
        <div className="preloader-brand">
          <span />
          PERSONAL PORTFOLIO
          <span />
        </div>

        {/* Animated Name */}
        <Typography component="h1" className="preloader-name">
          {"ALOK PRADHAN".split("").map((letter, index) => (
            <span
              key={index}
              style={{
                animationDelay: `${index * 0.09}s`,
              }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </Typography>

        {/* Professional Title */}
        <Typography component="p" className="preloader-role">
          JAVA FULL STACK DEVELOPER
        </Typography>

        {/* Circular Progress */}

        <Box className="preloader-progress">
          <svg className="progress-ring" viewBox="0 0 120 120">
            <circle
              className="progress-ring-background"
              cx="60"
              cy="60"
              r="52"
            />

            <circle
              className="progress-ring-value"
              cx="60"
              cy="60"
              r="52"
              style={{
                strokeDashoffset: 326.7256 - (326.7256 * progress) / 100,
              }}
            />
          </svg>

          <div className="progress-counter">
            <strong>{progress}</strong>
            <span>%</span>
          </div>
        </Box>

        {/* Terminal */}
        <div className="preloader-terminal">
          <div className="terminal-header">
            <div className="terminal-controls">
              <span className="dot-red" />
              <span className="dot-yellow" />
              <span className="dot-green" />
            </div>

            <span>SYSTEM INITIALIZATION</span>
          </div>

          <div className="terminal-body">
            {messages.map((message, index) => (
              <div
                key={message}
                className={`terminal-message ${
                  index <= activeMessage ? "message-visible" : ""
                } ${index === activeMessage ? "message-active" : ""}`}
              >
                <span className="terminal-symbol">&gt;</span>

                <span>{message}</span>

                {index < activeMessage && (
                  <span className="terminal-success">✓</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="preloader-footer">
          <span>DESIGNED & DEVELOPED BY ALOK</span>
          <span>VERSION 1.0</span>
        </div>
      </Box>
    </Box>
  );
}
