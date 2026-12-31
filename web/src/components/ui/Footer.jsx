import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaXTwitter } from 'react-icons/fa6';
import { siteInfo, menuFooter, socialLinks } from '@/data/siteData';
import Logo from './Logo';
import FooterInfo from './FooterInfo';

const socialIcons = {
  facebook:  FaFacebookF,
  instagram: FaInstagram,
  twitter:   FaXTwitter,
}

function Footer() {
  return (
    <footer className="bg-dark-gray text-white pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap gap-8 xl:gap-0">

          <div className="w-full xl:w-4/12">
            <Logo isFooter />
            <p className="mt-4 mb-6 max-w-xs text-sm leading-relaxed text-white">
              {siteInfo.description}
            </p>
            <div className="flex gap-4" role="list">
              {socialLinks.map(({ label, link, icon }, i) => {
                const Icon = socialIcons[icon]
                return (
                  <Link
                    key={i}
                    to={link}
                    aria-label={label}
                    role="listitem"
                    title={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white! hover:text-brand-primary! transition-colors duration-300"
                  >
                    {Icon && <Icon size={20} />}
                  </Link>
                )
              })}
            </div>
          </div>

          <div className="flex w-full xl:w-5/12 gap-8 xl:gap-0">
            {menuFooter.map((menu) => (
              <FooterInfo key={menu.title} {...menu} />
            ))}
          </div>

          <div className="w-full xl:w-3/12">
            <h3 className="mt-0 mb-4 text-lg! font-semibold text-white">Contato</h3>
            <address className="not-italic mb-3">
              <a
                href={`//google.com/maps/dir//${encodeURIComponent(siteInfo.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                title={siteInfo.address}
                className="text-sm text-white! hover:text-brand-primary! no-underline! transition-colors duration-200 leading-relaxed"
              >
                {siteInfo.address}
              </a>
            </address>
            <a
              href={`tel:${siteInfo.phone.replace(/\D/g, '')}`}
              title={siteInfo.phone}
              className="text-sm text-white! hover:text-brand-primary! no-underline! transition-colors duration-200"
            >
              {siteInfo.phone}
            </a>
          </div>

        </div>

        <hr className="border-white opacity-20 mt-8 mb-5" />

        <div className="text-center text-sm text-white">
          <span>&copy; {new Date().getFullYear()} {siteInfo.name}</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;