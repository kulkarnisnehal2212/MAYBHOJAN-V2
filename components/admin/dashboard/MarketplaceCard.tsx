import OverviewCard from "./OverviewCard";

interface Props {
  totalPending: number;
  todayOrders: number;
  todayRevenue: number;
}

export default function MarketplaceCard({
  totalPending,
  todayOrders,
  todayRevenue,
}: Props) {
  return (
    <OverviewCard
      pendingApplications={totalPending}
      todayOrders={todayOrders}
      todayRevenue={todayRevenue}
    />
  );
}
