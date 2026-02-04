import { useLocale } from 'next-intl';

import { getRelativeTimestamp } from './getRelativeTimestamp';

const useGetRelativeTimestamp = () => {
  const locale = useLocale();
  return (date: Date) => getRelativeTimestamp(date, locale);
};

export default useGetRelativeTimestamp;
