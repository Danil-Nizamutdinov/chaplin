import { TExampleComponent } from '../model/schema';

export const ExampleComponent: FCClass<TExampleComponent> = ({
  className,
  title,
  description,
}) => {
  return (
    <div
      className={className}
    >
      {title && (
        <div>
          {title}
        </div>
      )}

      {description && (
        <div>
          {description}
        </div>
      )}
    </div>
  );
};
