"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

export default function CarouselVertical() {
  return (
    <div className="py-12">
      <Carousel opts={{ align: "start" }} orientation="vertical" className="w-full max-w-xs">
        <CarouselContent className="-mt-1 h-69">
          {Array.from({ length: 5 }).map((_, i) => (
            <CarouselItem key={i} className="basis-1/2 pt-1">
              <div className="p-1">
                <Card>
                  <CardContent className="flex items-center justify-center py-6">
                    <span className="text-heading-sm">{i + 1}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}
