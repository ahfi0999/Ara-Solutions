import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getService, services } from '@/content/services';
import { site } from '@/content/site';
import { seoFor } from '@/content/seo';
import {
  EngagementComparison,
  RoleCoverage,
  ServiceCards,
  ServiceHero,
  ServicePillars,
  ServiceProcess,
  ServiceStory,
} from '@/components/services/ServiceSections';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Clientele } from '@/components/home/Clientele';
import { Faq } from '@/components/home/Faq';
import { Container, SectionHeading, sectionSpace } from '@/components/ui/Section';
import { shareImage } from '@/lib/share-image';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const path = `/services/${service.slug}/`;
  const seo = seoFor(path);
  const title = seo?.title ?? `${service.name} in Hyderabad`;
  const description = seo?.description ?? `${service.summary} ARA Solutions, Hyderabad.`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [shareImage] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.summary,
    provider: { '@type': 'Organization', name: site.name, url: site.url },
    areaServed: ['India', 'United States', 'United Kingdom'],
  };

  // Contract or Permanent? is shown on the two pages that compare them, between the dark process and the logos.
  const compare = service.slug === 'fulltime-staffing' || service.slug === 'corp-to-corp';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ServiceHero service={service} />
      <ServiceStory service={service} />
      <ServicePillars service={service} />
      {service.slug === 'fulltime-staffing' && <RoleCoverage />}
      <ServiceProcess service={service} />
      {compare && <EngagementComparison highlight={service.slug} spacing="beforeLine" />}
      <Clientele
        alumni={false}
        className="border-t border-line"
        spacing={compare ? 'betweenLines' : 'beforeLine'}
      />
      <div className="border-t border-line">
        <Faq
          scene="pinboard"
          spacing="afterLine"
          items={service.faqs}
          title={
            <>
              Questions About <em>{service.shortName}</em>
            </>
          }
        />
      </div>
      <ClosingCta defaultInterest={service.slug} title={service.closing.title} intro={service.closing.text} />
      <section className={sectionSpace()}>
        <Container>
          <SectionHeading eyebrow="More services" title="Other Ways We Can Help" />
          <div className="mt-10">
            <ServiceCards exclude={service.slug} />
          </div>
        </Container>
      </section>
    </>
  );
}
