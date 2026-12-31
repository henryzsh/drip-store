import { Link } from 'react-router-dom';

function FooterInfo({ title, informations = [] }) {
  return (
    <div className="flex-1">
      <h3 className="mb-4 text-lg font-semibold text-white">{title}</h3>
      <ul className="flex flex-col gap-2">
        {informations.map(({ text, link }) => (
          <li key={link}>
            <Link to={link} className="text-sm text-white transition-colors duration-200 hover:text-brand-primary">
              {text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterInfo;
