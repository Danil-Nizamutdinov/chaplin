import cx from 'classix';
import type { ComponentType } from 'react';
import { blockComponent } from '@/app-layer/config/block-component';
import type { TBuilderPage } from '@/app-layer/model/builder';

const BuilderPage = ({ content }: TBuilderPage) => {
  if (!content.length) return null;

  return (
    <main
      className={cx(
        'pt-64',
        'md:pt-92',
        'xxl:pt-101',
      )}
    >
      {content.map((block) => {
        const blockConfig = blockComponent[block.type];
        if (!blockConfig) return null;

        const Component = blockConfig as ComponentType<typeof block.data>;
        return <Component key={block.uuid} {...block.data} />;
      })}
    </main>
  );
};

export default BuilderPage;
