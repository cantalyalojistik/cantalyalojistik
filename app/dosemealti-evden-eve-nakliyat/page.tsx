import {
  DistrictPage,
  districtMetadata,
  getDistrict,
} from '@/components/district-page';

const district = getDistrict('dosemealti-evden-eve-nakliyat');

export const dynamic = 'force-static';
export const metadata = districtMetadata(district);

export default function Page() {
  return <DistrictPage district={district} />;
}
