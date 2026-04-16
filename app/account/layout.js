import SideNavigation from "@/app/_components/SideNavigation";


//How to get Content of the Page itself--> using children prop
export default function Layout({ children }) {
  return (
    <div className="grid grid-cols-[16rem_1fr] h-full gap-12">
      {/* <div>Navigation</div> */}
      <SideNavigation />
      <div className="py-1">{children}</div>

    
    </div>
  );
}
