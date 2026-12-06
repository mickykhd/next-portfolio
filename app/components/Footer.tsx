interface FooterProps {
  name: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
}

export function Footer({ name, githubUrl, linkedinUrl, email }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>
          &copy; {year} {name}. Crafted with Next.js.
        </span>
        <div className="footer-links">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${email}`}>Email</a>
          <a href="#about" className="footer-top-link">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
