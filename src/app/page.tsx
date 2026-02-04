import Homepage from '@/components/Home';
import { Navbar } from '@/components/Navigation';
import { generateDefaultPageMetadata } from '@/lib';

export async function generateMetadata() {
  return generateDefaultPageMetadata({
    namespace: 'homepage.meta',
  });
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Homepage />
    </>
  );
}
