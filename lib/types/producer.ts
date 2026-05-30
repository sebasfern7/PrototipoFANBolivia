export interface ProducerImpactPill {
  icon: string;
  label: string;
}

export interface Producer {
  id: string;
  name: string;
  tooltip: string;
  location: string;
  avatar: string;
  coverImage: string;
  ecoregion: string;
  impactPills: ProducerImpactPill[];
  story: string;
  productIds: string[];
  position: { top: string; left: string };
}
