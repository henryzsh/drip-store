import { Link } from 'react-router-dom'
import logoImg from '../../assets/Logos/logo-header.svg'

function Logo({ isWhite }) {
  return (
    <Link to="/">
      <img
        src={logoImg}
        alt="Digital Store"
        width={253}
        height={44}
        className="object-contain"
      />
    </Link>
  );
};

export default Logo