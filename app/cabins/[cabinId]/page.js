
import Cabin from "@/app/_components/Cabin";
import Reservation from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";
// import TextExpander from "@/app/_components/TextExpander";
import {  getCabin, getCabins } from "@/app/_lib/data-service";
//import { EyeSlashIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/solid";

//import Image from "next/image";
import { Suspense } from "react";

//Page-Title::
// export const metadata = {
//     title: "Cabin",
// };

//params,  ---->  route params like /blog/[id]

export async function generateMetadata({ params }) {
  const { name } = await getCabin(params.cabinId);
  return { title: `Cabin ${name}` };
}

//DYNAMIC PAGES STATIC WITH GENERATE STACTIC PARAMS::
export async function generateStaticParams() {
  const cabins = await getCabins();

  const ids = cabins.map((cabin) => ({ cabinId: String(cabin.id) }));
  //console.log((ids));

  return ids;
}

// PLACEHOLDER DATA
// const cabin = {
//   id: 89,
//   name: "001",
//   maxCapacity: 2,
//   regularPrice: 250,
//   discount: 0,
//   description:
//     "Discover the ultimate luxury getaway for couples in the cozy wooden cabin 001. Nestled in a picturesque forest, this stunning cabin offers a secluded and intimate retreat. Inside, enjoy modern high-quality wood interiors, a comfortable seating area, a fireplace and a fully-equipped kitchen. The plush king-size bed, dressed in fine linens guarantees a peaceful nights sleep. Relax in the spa-like shower and unwind on the private deck with hot tub.",
//   image:
//     "https://dclaevazetcjjkrzczpc.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg",
// };

export default async function Page({ params }) {
  //GET dynamically cabin id data instead of above PLACEHOLDER DATA
  const cabin = await getCabin(params.cabinId);

  // const settings = await getSettings();
  // const bookedDates = await getBookedDatesByCabinId(params.cabinId);

  // //USE PROMISE.ALL WHEN NETWORK SLOW IT SHOULD WAIT
  // const [cabin, settings, bookedDates] = await Promise.all(
  //   [
  //     getCabin(params.cabinId) , getSettings() , getBookedDatesByCabinId(params.cabinId)
  //   ]
  // )

  // const { id, name, maxCapacity, regularPrice, discount, image, description } =
  //   cabin;

  return (
    <div className="max-w-6xl mx-auto mt-8">
     
     <Cabin  cabin={cabin}  />

      <div>
        <h2 className="text-4xl font-semibold text-center mb-8 text-accent-400">
          Reserve {cabin.name} today. Pay on arrival.
        </h2>

        {/* DATA FETCHING STRATIGIES FOR THE DateSelector AND RESERVATION SECTION */}
        {/* <div  className="grid grid-cols-[1.4fr_1fr]  border border-primary-800 ">
          <DateSelector />
           <ReservationForm />
          
        </div> */}

        <Suspense fallback={<Spinner />}>
           <Reservation  cabin={cabin} />
        </Suspense>
        

        {/* ////////////////////////////////////////////////////////////////////// */}

      </div>


    </div>
  );
}
