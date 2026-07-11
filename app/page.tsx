import Image from "next/image";
import DataTable from "@/components/DataTable";
import {consoleAsyncStorageInstance} from "next/dist/server/app-render/console-async-storage-instance";
import Link from "next/link";

import {fetchCoinGecko} from "@/lib/coingecko.actions";
import {Suspense} from "react";
import CoinOverview, {CoinOverviewFallback} from "@/components/home/CoinOverview";
import TrendingCoins from "@/components/home/TrendingCoins";


export default async function Home() {


  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="main-container">
        <section className="home-grid">
            <Suspense fallback  ={<CoinOverviewFallback/>}>
                <CoinOverview/>
            </Suspense>
            <Suspense fallback={<div>Loading Trending Coins ...</div>}>
                <TrendingCoins/>
            </Suspense>
        </section>
        <section className="w-full mt-7 space-y-4">
          Categories
        </section>
      </main>
    </div>
  );
}
