import { JSX } from 'react';
import { ProviderLocation as ProviderLocationComponent } from 'src/core/molecules/ProviderLocation';
import { ProviderLocationProps } from 'src/core/molecules/ProviderLocation/ProviderLocation.types';

export const Default = (props: ProviderLocationProps): JSX.Element => {
  return (
    <div className="bsw-container  my-10 sm:my-6 md:my-16 ">
      <ProviderLocationComponent {...props} />
    </div>
  );
};

export default Default;
