import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      style={{
        padding: "2rem 0",
        textAlign: "center",
        marginTop: "3rem",
        color: "#aaa",
        borderTop: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      {/* SITE NAME */}
      <h3
        style={{
          color: "#5cf0e0",
          fontWeight: "700",
          marginBottom: "1rem",
          fontSize: "1.3rem",
        }}
      >
        Sanjay.dev
      </h3>

      {/* SOCIAL ICONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1.6rem",
          marginBottom: "1rem",
        }}
      >
        <a
          href="https://github.com"
          target="_blank"
          style={{
            fontSize: "1.8rem",
            color: "#5cf0e0",
            transition: "0.3s",
          }}
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com"
          target="_blank"
          style={{
            fontSize: "1.8rem",
            color: "#5cf0e0",
            transition: "0.3s",
          }}
        >
          <FaLinkedin />
        </a>

        <a
          href="mailto:sasanjay390@gmail.com"
          style={{
            fontSize: "1.8rem",
            color: "#5cf0e0",
            transition: "0.3s",
          }}
        >
          <FaEnvelope />
        </a>
      </div>

      {/* COPYRIGHT TEXT */}
      <p style={{ fontSize: "0.8rem", color: "#777" }}>
        © 2025 Sanjay Kumar — All Rights Reserved.
      </p>
    </footer>
  );
}
