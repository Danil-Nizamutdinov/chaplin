import type { ReactNode } from 'react';
import cx from 'classix';
import toolsImage from '@/assets/img/barber-tools.png';
import { PageSection } from '@/shared/ui/page-section';
import { Picture } from '@/shared/ui/picture';

type TAuthPanelProps = {
  title: string;
  hint?: ReactNode;
};

export const AuthPanel: FCClass<TAuthPanelProps> = ({ className, children, title, hint }) => (
  <PageSection title={title} className={cx('', className)}>
    {hint && <p className="t2 mt-14 text-grey-100 d:mt-16">{hint}</p>}
    <div
      className={cx(
        'flex flex-col gap-y-52',
        'd:flex-row d:justify-between',
        hint ? 'mt-13 t:mt-14' : 'mt-47 t:mt-49 d:mt-55',
      )}
    >
      <div className={cx('d:w-500', Boolean(hint) && 'pt-50 t:pt-54')}>
        {children}
      </div>
      <div className="relative min-h-236 t:min-h-326 d:w-15/32 d:min-h-558">
        <Picture src={toolsImage.src} fill noLazy sizes="(min-width: 1280px) 47vw, 100vw" alt="" />
      </div>
    </div>
  </PageSection>
);
