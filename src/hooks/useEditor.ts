import { checkIsNotNormal } from 'src/utils/config';
import { useSitecore } from '@sitecore-content-sdk/nextjs';

export const useEditor = () => {
  const { page } = useSitecore();
  const isEditing = checkIsNotNormal(page);
  return isEditing;
};
