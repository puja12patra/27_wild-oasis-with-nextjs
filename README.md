This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Each page in next js is server component

## Title of Page::
```
    export const metadata = {
    // title: "The Wild Oasis",
    title: {
        template: "%s : The Wild Oasis",
        default: "Welcome - The Wild Oasis",
    },

    description:
        "Luxurious Cabin Hotel, located in the heart of Italian Dolomites, surrounded by beautiful mountains and dark forests",
    };
```

## Fav icon::
icon.png under app folder

app/layout.js
```js
    export const metadata = {
  title: "The Wild Oasis",
  icons: {
    icon: "/icon.png",
  },
};
```



## Fonts::
import {Josefin_Sans} from "next/font/google;

const josefin = Josefin_Sans(
    {
        subsets: ["latin"],
        display: "swap",
    }
);
console.log(josefin)

## ---------------------supabase Settings::--------------------------------------##
# const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0Ymxib2F0Y2Nnc2NjbW5pa3RsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2MTkzMjQsImV4cCI6MjA3OTE5NTMyNH0.RkynZ157o_qn4j9gOgjjZvHdErcgrTa189N33igTD3c";

 BUT THIS ABOVE KEY IS FOR USER WHO ONLY HAVING ACCOUNT (IN SUPABSE->AUTHENTICATED USER) IN THAT WEBSITE , THEY ONLY ACCESS. BUT IN THIS NEXT JS PROJECT WE WANT ALL THE USERS (WITH + WITHOUT AUTHENTICATED) CAN ACCESS THE NEXT JS WEBSITE
SO WE USE in supabase service-role KEY TO BYPASS ROW LEVEL SECURITY

## IN supabase Website:: Project Settings-->API Keys--->service_role secret
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0Ymxib2F0Y2Nnc2NjbW5pa3RsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MzYxOTMyNCwiZXhwIjoyMDc5MTk1MzI0fQ.EH8vzYAYOEsq__Gt8Ct8UkVDiDaIVNQGT2dQNFZauLo
<!-- WHOEVER HAS THAT ABOVE KEY CAN HAVE FULL ACCESS OF ANY DATA ON THE WEBSITE -->
import supabase from "./supabase";

## ------------------Fetching and Displaying CabinList--------------##
ChunkLoadError: Loading chunk app/layout failed
(timeout: http://localhost:3000/_next/static/chunks/app/layout.js)
This means:

➡️ The browser tried to download compiled JS for layout.js
➡️ That JS file either crashed, didn’t build properly, or contains invalid runtime code
➡️ So the chunk never finished loading

This is usually caused by a runtime crash, not a network problem.

```js
     {/*TO FIX ERROR:: ChunkLoadError: Loading chunk app/layout failed(timeout: http://localhost:3000/_next/static/chunks/app/layout.js) 🚨 The REAL culprit: next/image + invalid src */}

      <div className="flex-1 relative ">
        <Image
          src={image} // ✅ image already full URL
          fill
          alt={`Cabin ${name}`}
          className="object-cover border-r border-primary-800"
        />
      </div>
```

```js
    {/*ERROR:: src={image} // ✅ image already full URL Even with width + height, Next/Image will HARD CRASH if any of these are true at runtime: */}

     {/*TO FIX ERROR:: ChunkLoadError: Loading chunk app/layout failed(timeout: http://localhost:3000/_next/static/chunks/app/layout.js) 🚨 The REAL culprit: next/image + invalid src */}

      <div className="flex-1 relative ">
        <Image
          src={image} // ✅ image already full URL
          fill
          alt={`Cabin ${name}`}
          className="object-cover border-r border-primary-800"
        />
      </div>
```
## We need Global React Bounderies For Handling the App in Production::

## Static Page generate:: "prod": "next build && next start",
## npm run prod

## Now Make this page Dynamic-->export const revalidate=0