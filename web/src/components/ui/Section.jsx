import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function Section({
  title,
  titleAlign = 'left',
  as: Heading = 'h2',
  link,
  className = '',
  children,
}) {
  return (
    <section className={`my-8 xl:my-12 ${className}`}>
      <div className="max-w-7xl mx-auto px-4">

        {title && (
          <div className={`flex items-center mb-6 gap-4 ${titleAlign === 'center' ? 'justify-center' : 'justify-between'}`}>
            <Heading className="text-2xl! font-bold text-dark-gray-2! no-underline!">
              {title}
            </Heading>
            {link?.href && (
              <Link
                to={link.href}
                className="text-base md:text-lg shrink-0 text-brand-primary! hover:text-brand-tertiary! transition-colors duration-200 flex items-center gap-2 no-underline!"
              >
                {link.text}
                <ArrowRight size={18} aria-hidden />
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
