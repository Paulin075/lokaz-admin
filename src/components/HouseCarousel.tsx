import { useCallback } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { Card } from "@/components/ui/card"
import house1 from "@/assets/house-1.jpg"
import house2 from "@/assets/house-2.jpg"
import house3 from "@/assets/house-3.jpg"

const houses = [
  {
    id: 1,
    image: house1,
    title: "Villa Moderne",
    location: "Lomé, Togo",
    price: "€45/nuit"
  },
  {
    id: 2,
    image: house2,
    title: "Appartement Centre-Ville",
    location: "Kara, Togo",
    price: "€30/nuit"
  },
  {
    id: 3,
    image: house3,
    title: "Maison Familiale",
    location: "Sokodé, Togo",
    price: "€60/nuit"
  }
]

export function HouseCarousel() {
  const [emblaRef] = useEmblaCarousel(
    { 
      loop: true,
      align: "start",
      slidesToScroll: 1,
    },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  )

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {houses.map((house) => (
            <div key={house.id} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] px-3">
              <Card className="overflow-hidden bg-lokaz-white/10 backdrop-blur-lg border-lokaz-white/20 hover:bg-lokaz-white/15 transition-all duration-300 hover:scale-105 hover:shadow-lokaz-lg">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={house.image}
                    alt={house.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-lokaz-white">
                    <h3 className="text-lg font-semibold mb-1">{house.title}</h3>
                    <p className="text-sm text-lokaz-white/90 mb-2">{house.location}</p>
                    <div className="bg-lokaz-orange/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                      {house.price}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}