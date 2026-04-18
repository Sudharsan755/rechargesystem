import RechargeForm from "./RechargeForm";

interface PageProps {
  searchParams: Promise<{
    operator?: string;
    amount?: string;
  }>;
}

export default async function RechargePage(props: PageProps) {
  const searchParams = await props.searchParams;

  const defaultOperator = searchParams.operator || "";
  const defaultAmount = searchParams.amount || "";

  return <RechargeForm defaultOperator={defaultOperator} defaultAmount={defaultAmount} />;
}