import { AppSidebar } from "@/components/layout/app-sidebar"
import { SiteHeader } from "@/components/layout/site-header"
import Paywall from "@/components/overlay/paywall"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

import { auth } from "@/lib/auth"; // Ton instance Better Auth serveur
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/login");
  }


  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 62)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
      className="h-screen"

    >
      <AppSidebar variant="inset"/>
      {/* <div className="h-screen w-full flex-1"> */}
        <SidebarInset>
          <SiteHeader />
          <div className="flex flex-1 flex-col relative h-0">
            {/* <Paywall/> */}
            <div className="@container/main flex flex-1 flex-col gap-2 overflow-auto">
              <div className="flex flex-col gap-4 py-4 px-8 md:gap-6 md:py-6">
               
                  {children}
              </div>
            </div>
          </div>
        </SidebarInset>
      {/* </div> */}
    </SidebarProvider>
  )
}
