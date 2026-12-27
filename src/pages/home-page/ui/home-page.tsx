import type { Metadata } from 'next';
import { metaObject } from '@/app-layer/config/meta';
import { getMasters, getServices } from '@/entities/catalog';
import { BookingCta } from '@/widgets/booking-cta';
import { Hero } from '@/widgets/hero';
import { HomeMasters } from '@/widgets/home-masters';
import { HomeServices } from '@/widgets/home-services';
import { Studio } from '@/widgets/studio';

export const metadata: Metadata = {
  title: `${metaObject.title} — барбершоп и салон красоты на Чистых прудах`,
  description: 'Стрижки, укладки и уход за бородой в Москве. Выберите услугу, мастера и время визита в студию «Чаплин».',
};

export default async function HomePage() {
  const [services, masters] = await Promise.all([getServices(), getMasters()]);

  return (
    <main>
      <Hero />
      <Studio mastersCount={masters.length} servicesCount={services.length} />
      <HomeServices services={services} />
      <HomeMasters masters={masters} />
      <BookingCta />
    </main>
  );
}
