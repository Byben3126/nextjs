"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { IconCirclePlusFilled, type Icon } from "@tabler/icons-react"

// import NewConferenceDrawer from "@/features/conferences/components/NewConferenceDrawer"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: Icon
  }[]
}) {
  const pathname = usePathname()

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        {/* BOUTON D'ACTION CRÉATION (Reste inchangé car c'est un Drawer) */}
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-2">
            {/* <NewConferenceDrawer>
              <SidebarMenuButton
                tooltip="Quick Create"
                className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 duration-200 ease-linear"
              >
                <IconCirclePlusFilled />
                <span>Créer une conference</span>
              </SidebarMenuButton>
            </NewConferenceDrawer> */}
          </SidebarMenuItem>
        </SidebarMenu>

        {/* LISTE DES ITEMS DE NAVIGATION */}
        <SidebarMenu>
          {items.map((item) => {
            // Vérifie si le chemin actuel correspond à l'URL de l'item
            // Tu peux utiliser .startsWith(item.url) si tu as des sous-pages
            const isActive = pathname === item.url 

            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton 
                  asChild // 4. Important : permet de passer le style au composant enfant (Link)
                  isActive={isActive} // 5. Applique le style "actif" de Shadcn
                  tooltip={item.title}
                >
                  <Link href={item.url}>
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}