// import CabinCard from "@/app/_components/CabinCard";
// import { getCabins } from "../_lib/data-service";

import { Suspense } from "react";
import CabinList from "../_components/CabinList";
import Spinner from "../_components/Spinner";
import Filter from "../_components/Filter";
import ReservationReminder from "../_components/ReservationReminder";


//Dynamic Page: whatever changes done on supabase, that will reflect in this project, each page regenerate for new request
export const revalidate = 3600;
//export const revalidate = 15; //after 15 sec the value should reflect in project

export const metadata = {
  title: "Cabins",
}
// export default function Cabins()
// {
//     return (
//         <div>
//             <h1>This is Cabins Page under app folder</h1>
//         </div>
//     )
// }


//searchParams ---> query params from URL

export default async function Page({searchParams}) {
  //console.log(searchParams);

  //“If capacity exists, use it. If it is null or undefined, default to "all".”
  const filter = searchParams?.capacity ?? "all";
  
  // CHANGE
  //const cabins = [];
  //FETCH DATA FROM CABIN
  //const cabins = await getCabins()

  return (
    <div>
      <h1 className="text-4xl mb-5 text-accent-400 font-medium">
        Our Luxury Cabins
      </h1>
      {/* <p>{Math.random()}</p> */}
      <p className="text-primary-200 text-lg mb-10">
        Cozy yet luxurious cabins, located right in the heart of the Italian
        Dolomites. Imagine waking up to beautiful mountain views, spending your
        days exploring the dark forests around, or just relaxing in your private
        hot tub under the stars. Enjoy nature&apos;s beauty in your own little home
        away from home. The perfect spot for a peaceful, calm vacation. Welcome
        to paradise.
      </p>

      {/* {cabins.length > 0 && (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
          {cabins.map((cabin) => (
            <CabinCard cabin={cabin} key={cabin.id} />
          ))}
        </div>
        
      )} */}
     
     
     <div className="flex justify-end mb-8">
      <Filter/>
     </div>

     <Suspense fallback={<Spinner />}   key={filter} >
      <CabinList filter={filter} />
      <ReservationReminder />
     </Suspense>

    </div>
  );
}
