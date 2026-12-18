import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="footer wrap">
      <span>© {new Date().getFullYear()} Zachary Jones</span>
      <span className="footer__links">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.linkedin} target="_blank" rel="noopener">
          LinkedIn
        </a>
        <a href={profile.resume} target="_blank" rel="noopener">
          Résumé
        </a>
      </span>
      <span className="footer__note">Built with React and React Bits. Screenshots use demo or example data.</span>
    </footer>
  );
}
