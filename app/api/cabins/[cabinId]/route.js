//CREATE AN API ENDPOINT  WITH ROUTE HANDLERS

import { getBookedDatesByCabinId, getCabin } from "@/app/_lib/data-service";


export async function GET(request, {params})
{
  //http://localhost:3000/api/cabins/76
  //console.log(request);
  //console.log(params);//get { cabinId: '76' }

  //GET cabinId from params
  const {cabinId} = params;

  try{
    const [cabin, bookedDates]  = await Promise.all([getCabin(cabinId) ,   getBookedDatesByCabinId(cabinId)]);

     return Response.json({cabin, bookedDates});
  } catch{
     return Response.json({message: "cabin not found"})
  }
  
 
}


//export async function POST()
// {

// }