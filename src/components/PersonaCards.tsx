import { JSX } from 'react';
import { PersonaCard as PersonaCardComponent } from 'src/core/molecules/PersonaCard';
import { PersonaCardFields } from 'src/core/molecules/PersonaCard';

export const Default = (props: PersonaCardFields): JSX.Element => {
  return <PersonaCardComponent {...props} />;
};

export default Default;
