//USE THIS COMPONENT AS A CLIENT COMPONENT:: NOW EASILY RENDER BY useState AND GIVE INTERACTIVITY
"use client";

import { useState } from "react";

export default  function Counter({users})
{
    const [count, setCount] = useState(0);

    //console.log(users);
    

    return (
        <div>
            <p>There are {users.length} users</p>
        <button  onClick={() => setCount((currCount)=> currCount + 1)}   >{count}</button>
       </div>
    )

}