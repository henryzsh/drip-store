import { Link } from 'react-router-dom';

function Section({
  title,
  titleAlign = 'left',
  link,
  className = '',
  children,
}) {
  return (
    <section className={`my-8 xl:my-12 ${className}`}>
      <div className="max-w-7xl mx-auto">

        {title && (
          <div className={`flex items-center mb-6 px-2 ${titleAlign === 'center' ? 'justify-center' : 'justify-between'}`}>
            <h2 className="text-2xl! xl:text-3xl! font-bold text-dark-gray-2! no-underline!">
              {title}
            </h2>
            {link?.href && (
              <Link
                to={link.href}
                className="text-base text-brand-primary! font-bold hover:text-brand-tertiary! transition-colors duration-200 flex items-center gap-2 no-underline!"
              >
                {link.text}
                <span aria-hidden>→</span>
              </Link>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export default Section;