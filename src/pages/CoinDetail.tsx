import { LoaderFunctionArgs, useRouteLoaderData } from "react-router";
import { getCoinData } from "../utils/utils";

import Coin from "../components/Coin";
import { CoinData } from "../utils/apiTypeDeclaration";

export default function CoinDetail() {
  const coinData = useRouteLoaderData("coin-detail") as CoinData;
  return <Coin coinData={coinData} />;
}

export async function loader({
  request,
  params,
}: LoaderFunctionArgs): Promise<CoinData> {
  if (!params.id) {
    throw new Error("No id specified!");
  }
  const id = params.id;
  const coinDetails = await getCoinData({ id });
  return coinDetails;
}
