import { getAllServices } from '@/lib/getServices';
import { getQuickRefData } from '@/lib/getQuickRef';
import ServicesPage from '@/components/ServicesPage';

export default async function Home() {
  const [services, quickRefData] = await Promise.all([
    getAllServices(),
    Promise.resolve(getQuickRefData()),
  ]);

  return <ServicesPage services={services} quickRefData={quickRefData} />;
}
