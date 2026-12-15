"use client"

import * as React from "react"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import SidebarApp from "~/demos/sidebar/app"

type Variant = "sidebar" | "floating" | "inset"

export default function SidebarVariants() {
  const [variant, setVariant] = React.useState<Variant>("floating")
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Tabs value={variant} onValueChange={(v) => setVariant(v as Variant)}>
        <TabsList>
          <TabsTrigger value="sidebar">Sidebar</TabsTrigger>
          <TabsTrigger value="floating">Floating</TabsTrigger>
          <TabsTrigger value="inset">Inset</TabsTrigger>
        </TabsList>
      </Tabs>
      <SidebarApp key={variant} variant={variant} />
    </div>
  )
}
