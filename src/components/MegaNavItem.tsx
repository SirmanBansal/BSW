import {
  ComponentParams,
  ComponentRendering,
  Field,
  Placeholder,
  withDatasourceCheck,
} from '@sitecore-content-sdk/nextjs';
import { JSX, useEffect, useMemo, useState } from 'react';
import { cn } from 'src/core/lib/utils';

interface Fields {
  id: string;
  NavTabTitle: Field<string>;
}

type NavTabProps = {
  params: { [key: string]: string };
  fields: Fields;
  rendering: ComponentRendering & { params: ComponentParams };
};
type RenderingWithUid = ComponentRendering & { uid: string };

const MegaNavItem = (props: NavTabProps): JSX.Element => {
  const { rendering } = props;
  const uid = (rendering as RenderingWithUid).uid;
  const placeholderKey = useMemo(
    () => `meganavcontent-${props.params.DynamicPlaceholderId}`,
    [props.params.DynamicPlaceholderId]
  );

  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const updateActiveState = () => {
      const storedUid = localStorage.getItem('active-menu-item');
      setIsActive(storedUid === uid);
    };

    updateActiveState();

    const interval = setInterval(updateActiveState, 300);
    return () => clearInterval(interval);
  }, [uid]);

  if (!isActive) return <></>;
  return (
    <div className={cn('meganav-item bsw-container py-6')}>
      <Placeholder name={placeholderKey} rendering={rendering} />
    </div>
  );
};

export default withDatasourceCheck()<NavTabProps>(MegaNavItem);
