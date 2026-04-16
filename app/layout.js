//NOW USE ALIAS-> "@/app" instead of .

// import Logo from "@/app/_components/Logo";
// import Navigation from "@/app/_components/Navigation";
import "@/app/_styles/globals.css";

//FONTS:
import { Josefin_Sans } from "next/font/google";
import Header from "./_components/Header";
import { ReservationProvider } from "./_components/ReservationContext";

//FOR ANY TOAST NOTIFICATIONS::
import { Toaster } from "react-hot-toast";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});
//console.log(josefin)

//TITLE & Fav Icon settings
export const metadata = {
  // title: "The Wild Oasis",
  title: {
    template: "%s : The Wild Oasis",
    default: "Welcome - The Wild Oasis",
  },
  icons: {
    icon: "/icon.png",
  },

  description:
    "Luxurious Cabin Hotel, located in the heart of Italian Dolomites, surrounded by beautiful mountains and dark forests",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* className="bg-primary-950 text-primary-100 min-h-screen" */}
      <body
        className={` ${josefin.className} bg-primary-950 text-primary-100 min-h-screen flex flex-col relative`}
      >
        {/* <header>
          <Logo />
          <Navigation />
        </header> */}

        <Header />

        <div className="flex-1 px-8 py-12 grid ">
          <main className="max-w-7xl  mx-auto  w-full">
            <ReservationProvider>{children}</ReservationProvider>
          </main>
        </div>

        {/* ✅ ADD THIS Toast Notification */}
        <Toaster
          position="top-right"
          toastOptions={{
            success: {
              style: {
                background: "#16a34a",
                color: "#fff",
              },
            },
            error: {
              style: {
                background: "#dc2626",
                color: "#fff",
              },
            },
          }}
        />

        {/* <footer className="bg-primary-600" >@Copyrigt by the Wild Oasis</footer> */}
      </body>
    </html>
  );
}
