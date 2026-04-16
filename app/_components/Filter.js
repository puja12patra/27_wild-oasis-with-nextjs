//TO MAKE CLIENT_COMPONENT[TextExpander] UNDER SERVER_COMPONENT[cabinId->page.js]
"use client" //for this directive, we now cross the server-client boundary

import { usePathname, useSearchParams } from 'next/navigation'
import { useRouter } from "next/navigation";
import React from 'react'

function Filter() {

    //http://localhost:3000/cabins?capacity=all
   const searchParams = useSearchParams();
   const router = useRouter();
   const pathName = usePathname();

   const activeFilter = searchParams.get('capacity') ?? "all"

  function handleFilter(filter)
  {
    const params = new URLSearchParams(searchParams);
    //http://localhost:3000/cabins?capacity=all
    params.set("capacity" , filter);
    router.replace(`${pathName}?${params.toString()}`  ,  {scroll:false})
  }



  return (
    <div className='border border-primary-800 flex'>
        {/* <button className='px-5 py-2 hover:bg-primary-700'  onClick={() => handleFilter('all')}>all cabins</button>
        <button className='px-5 py-2 hover:bg-primary-700'  onClick={() => handleFilter('small')}>1&mdash; 3 guests</button>
        <button className='px-5 py-2 hover:bg-primary-700'  onClick={() => handleFilter('medium')}>4&mdash; 7 guests</button>
        <button className='px-5 py-2 hover:bg-primary-700'  onClick={() => handleFilter('large')}>8&mdash; 12 guests</button> */}


        <Button  filter="all" handleFilter={handleFilter} activeFilter={activeFilter}   >all cabins</Button>
        <Button  filter="small" handleFilter={handleFilter} activeFilter={activeFilter} >1&mdash; 3 guests</Button>
        <Button  filter="medium" handleFilter={handleFilter} activeFilter={activeFilter} >4&mdash; 7 guests</Button>
        <Button  filter="large" handleFilter={handleFilter} activeFilter={activeFilter}  >8&mdash; 12 guests</Button>
       
    </div>
  )
}


//Seperate component
function Button({filter, handleFilter, activeFilter , children})
{
  return(
    <button className={`px-5 py-2 hover:bg-primary-700  ${filter===activeFilter ? 'bg-primary-700 text-primary-50' : '' }  `}  
    onClick={() => handleFilter(filter)}>{children}
    </button>
  )
}
export default Filter;