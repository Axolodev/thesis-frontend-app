'use client';

import { $api } from '@/api/client';

export default function Page() {
  const { data, error, isLoading } = $api.useQuery('get', '/evaluation/phases');

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {JSON.stringify(error)}</div>;

  return <div>{JSON.stringify(data)}</div>;
}
