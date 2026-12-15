import VehicleDetailPage from './vehicle-detail';

// Static export needs the list of ids up front. The page does not read the
// id yet, so one page is built and public/_redirects serves it for every id.
export function generateStaticParams() {
  return [{ id: 'featured' }];
}

export default function Page() {
  return <VehicleDetailPage />;
}
