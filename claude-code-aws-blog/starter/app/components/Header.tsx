import Link from 'next/link';
import { withBasePath } from '../lib/basePath';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container mx-auto px-4">
        <div className="header-content">
          <Link href={withBasePath('/')} className="logo-link">
            <div className="logo">
              <span className="logo-aws">AWS</span>
              <span className="logo-divider">|</span>
              <span className="logo-text">Claude Code Blog</span>
            </div>
          </Link>

          <nav className="nav-menu">
            <Link href={withBasePath('/')} className="nav-link">
              Home
            </Link>
            <Link href={withBasePath('/posts')} className="nav-link">
              Posts
            </Link>
            <Link href={withBasePath('/about')} className="nav-link">
              About
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
