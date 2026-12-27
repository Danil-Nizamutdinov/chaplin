'use client';

import 'swiper/css';
import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { A11y, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { TMaster } from '@/entities/catalog';
import { MasterCard } from '@/entities/master';
import { MEDIA_SIZES } from '@/shared/enums';

type TMastersSliderProps = {
  masters: TMaster[];
};

export const MastersSlider: FCClass<TMastersSliderProps> = ({ className, masters }) => {
  const common = useTranslation('common');
  const t = useTranslation('masters');

  if (!masters.length) {
    return <p className={cx('t2 text-grey-100', className)}>{t('empty')}</p>;
  }

  return (
    <Swiper
      className={cx('', className)}
      aria-label={common('masters')}
      modules={[A11y, Keyboard]}
      keyboard
      grabCursor
      spaceBetween={16}
      slidesPerView={1.55}
      breakpoints={{
        [MEDIA_SIZES.TABLET]: { slidesPerView: 2.55 },
        [MEDIA_SIZES.DESKTOP]: { slidesPerView: 3.55 },
      }}
    >
      {masters.map(master => (
        <SwiperSlide key={master.id}>
          <MasterCard master={master} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};
