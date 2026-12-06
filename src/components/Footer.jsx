export function Footer({ profile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {year} {profile.name} (
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
            @{profile.handle}
          </a>
          ). Built with React &amp; Vite.
        </p>
        <a href="#top" className="back-to-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
