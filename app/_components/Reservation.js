import React from 'react'
import DateSelector from "@/app/_components/DateSelector";
import ReservationForm from "@/app/_components/ReservationForm";
import { getBookedDatesByCabinId, getSettings } from "@/app/_lib/data-service";
import { auth } from '../_lib/auth';
import LoginMessage from './LoginMessage';

 {/* DATA FETCHING STRATIGIES FOR THE DateSelector AND RESERVATION SECTION */}
async function Reservation({cabin}) {

   // 🛑 SAFETY CHECK
  if (!cabin || !cabin.id) {
    throw new Error("Reservation: cabin or cabin.id is missing");
  }



    //USE PROMISE.ALL WHEN NETWORK SLOW IT SHOULD WAIT
  const [settings, bookedDates] = await Promise.all(
    [
      getSettings() , getBookedDatesByCabinId(cabin.id)
    ]
  );

  const session = await auth();

  return <div  className="grid grid-cols-[1.3fr_1fr]  border border-primary-800">
       <DateSelector settings={settings} bookedDates={bookedDates} cabin={cabin}  />
       
       {session?.user ? <ReservationForm cabin={cabin}  user={session.user}   />  : <LoginMessage /> }
  </div>
    

  
}
export default Reservation;