import Layout from '@/components/layouts/Layout';
import Section from '@/components/ui/Section';
import { pagesData } from '@/data/pagesData';

function InfoPage({ page }) {
    const { title, sections } = pagesData[page];

    return (
        <Layout>
            <Section as="h1" title={title}>
                <div className="grid gap-8 rounded bg-white p-7.5 lg:grid-cols-2 lg:gap-x-16 lg:p-10">
                    {sections.map((section, index) => (
                        <section key={index} className="max-w-3xl">
                            {section.title && (
                                <h2 className="mb-2 text-lg font-bold text-dark-gray-2">{section.title}</h2>
                            )}
                            {section.text?.map((paragraph) => (
                                <p key={paragraph} className="mb-3 leading-relaxed text-dark-gray-2 last:mb-0">{paragraph}</p>
                            ))}
                            {section.link && (
                                <a
                                    href={section.link.href}
                                    className="text-brand-primary underline transition-colors hover:text-brand-tertiary"
                                >
                                    {section.link.text}
                                </a>
                            )}
                        </section>
                    ))}
                </div>
            </Section>
        </Layout>
    );
}

export default InfoPage;
