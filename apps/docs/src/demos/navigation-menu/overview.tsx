import { BarChart3Icon, FileTextIcon, UsersIcon, WalletIcon } from "lucide-react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

const products = [
  { title: "Invoices", description: "Bill customers and get paid by M-Pesa or card.", icon: FileTextIcon },
  { title: "Payouts", description: "Send money to suppliers in bulk.", icon: WalletIcon },
  { title: "Customers", description: "Everyone you bill, in one list.", icon: UsersIcon },
  { title: "Reports", description: "Cash flow, tax and aged debt.", icon: BarChart3Icon },
]

export default function NavigationMenuOverview() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[30rem] grid-cols-2 gap-1">
              {products.map(({ title, description, icon: Icon }) => (
                <li key={title}>
                  <NavigationMenuLink href="#" className="items-start gap-3">
                    <Icon className="mt-0.5" />
                    <div className="flex flex-col gap-1">
                      <span>{title}</span>
                      <span className="text-paragraph-sm text-muted-foreground">{description}</span>
                    </div>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-56 gap-1">
              {["Guides", "API reference", "Changelog"].map((t) => (
                <li key={t}>
                  <NavigationMenuLink href="#">{t}</NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className="px-4">Pricing</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
