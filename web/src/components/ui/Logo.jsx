import { Link } from 'react-router-dom';
import { LogoData } from '@/data/siteData';

function Logo({ isFooter }) {
  const logo = isFooter ? LogoData.footer : LogoData.header;

  return (
    <Link to="/">
      <img
        src={logo.image}
        alt={logo.name}
        width={253}
        height={44}
        className="w-32 min-[360px]:w-40 lg:w-[253px] max-w-none"
      />
    </Link>
  );
}

export default Logo;