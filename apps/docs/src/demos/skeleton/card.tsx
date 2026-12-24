"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { FancyButton } from "@/components/ui/fancy-button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function SkeletonCard() {
  const [loading, setLoading] = React.useState(true)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <Card className="w-full">
        <CardHeader className="flex flex-row items-center gap-3">
          {loading ? (
            <>
              <Skeleton shape="circle" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="w-1/2" />
                <Skeleton className="w-1/3" />
              </div>
            </>
          ) : (
            <>
              <Avatar>
                <AvatarFallback>WN</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-label-sm">Wanjiru Njoroge</span>
                <span className="text-paragraph-xs text-muted-foreground">Finance lead</span>
              </div>
            </>
          )}
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton shape="block" className="w-full" />
          ) : (
            <img src="/demo/mesh-2.svg" alt="" className="h-32 w-full rounded-lg object-cover" />
          )}
        </CardContent>
      </Card>
      <FancyButton variant="outline" size="xs" onClick={() => setLoading((l) => !l)}>
        {loading ? "Show content" : "Show skeleton"}
      </FancyButton>
    </div>
  )
}
