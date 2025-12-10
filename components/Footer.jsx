// components/Footer.jsx

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Jadesola Obayomi. All rights reserved.</p>
      <p className="footer-sub">
        Built with Next.js • Includes AI Career Helper
      </p>
    </footer>
  );
}
