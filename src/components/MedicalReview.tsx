import { JSX } from 'react';
import { MedicalReview as MedicalReviewComponent } from 'src/core/molecules/MedicalReview';
import { MedicalReviewProps } from 'src/core/molecules/MedicalReview/MedicalReview.types';

export const Default = (props: MedicalReviewProps): JSX.Element => {
  return (
    <div className="bsw-container my-10 sm:my-14 md:my-16">
      <MedicalReviewComponent {...props} />
    </div>
  );
};

export default Default;
