import Link from "next/link";

//import Counter from "./_components/Counter";
//NOW USE ALIAS-> "@/app" instead of .
import Counter from "@/app/_components/Counter";

export default async function Home() {
  //fetch data from fake API
  const res = await fetch("https://jsonplaceholder.typicode.com/users");

  const data = await res.json();
  console.log(data);

  return (
    <div>
      <h1>The Wild Oasis. Welcome to Home Page!</h1>

    {/* ----------------------------------HOW TO FETCH DATA FROM API ------------------------------ */}
     {/* WITHOUT RETURN:: Use parentheses instead of braces: */}
      <ul>
        {data.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      {/* with explicit return-->If you want to keep {}: */}
      {/* <ul>
        {data.map((user) => {
          return <li key={user.id}>{user.name}</li>;
        })}
      </ul> */}

      <Counter users={data} />

      <Link href="/cabins">Explore Luxury cabins.</Link> 

      {/* ///////////////////////////////////////////////////////////////////////////////////////// */}
    </div>
  );
}
//FAKE API DATA: https://jsonplaceholder.typicode.com/users
