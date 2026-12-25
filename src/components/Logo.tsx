import { Sparkle } from './Sparkle';

type LogoProps = {
  onClick?: () => void;
};

export function Logo({ onClick }: LogoProps) {
  return (
    <a href="#home" className="logo" aria-label="Adrian Vale — back to top" onClick={onClick}>
      <span className="logo__mark">
        <Sparkle />
      </span>
      <span className="logo__text">
        adrian vale<span className="logo__reg">®</span>
      </span>
    </a>
  );
}
