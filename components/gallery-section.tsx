"use client"

import { useState } from "react"
import Image from "next/image"
import { Play, X, ChevronLeft, ChevronRight } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

type MediaItem = {
    type: "image" | "video"
    src: string
    thumbnail: string
    titleES: string
    titleEN: string
}

const galleryItems: MediaItem[] = [
    {
        type: "image",
        src: "/videos/image1.jpeg",
        thumbnail: "/videos/image1.jpeg",
        titleES: "Plantaciones de Maní",
        titleEN: "Peanut Plantations",
    },
    {
        type: "video",
        src: "/videos/wsp1.mp4",
        thumbnail: "/videos/wsp1.mp4",
        titleES: "Cosecha Mecanizada",
        titleEN: "Mechanized Harvest",
    },
    {
        type: "video",
        src: "/videos/wsp2.mp4",
        thumbnail: "/videos/wsp2.mp4",
        titleES: "Cosecha Mecanizada",
        titleEN: "Mechanized Harvest",
    },
    {
        type: "video",
        src: "/videos/wsp3.mp4",
        thumbnail: "/videos/wsp3.mp4",
        titleES: "Cosecha Mecanizada",
        titleEN: "Mechanized Harvest",
    },
    {
        type: "video",
        src: "/videos/wsp4.mp4",
        thumbnail: "/videos/wsp4.mp4",
        titleES: "Cosecha Mecanizada",
        titleEN: "Mechanized Harvest",
    },
    {
        type: "video",
        src: "/videos/wsp5.mp4",
        thumbnail: "/videos/wsp5.mp4",
        titleES: "Cosecha Mecanizada",
        titleEN: "Mechanized Harvest",
    },
    {
        type: "video",
        src: "/videos/wsp6.mp4",
        thumbnail: "/videos/wsp6.mp4",
        titleES: "Cosecha Mecanizada",
        titleEN: "Mechanized Harvest",
    },
    {
        type: "video",
        src: "/videos/wsp7.mp4",
        thumbnail: "/videos/wsp7.mp4",
        titleES: "Cosecha Mecanizada",
        titleEN: "Mechanized Harvest",
    },
]

export function GallerySection() {
    const { t } = useLanguage()
    const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null)
    const [lightboxIndex, setLightboxIndex] = useState(0)

    const openLightbox = (item: MediaItem, index: number) => {
        setSelectedItem(item)
        setLightboxIndex(index)
    }

    const closeLightbox = () => {
        setSelectedItem(null)
    }

    const navigateLightbox = (direction: "prev" | "next") => {
        const newIndex =
            direction === "prev"
                ? (lightboxIndex - 1 + galleryItems.length) % galleryItems.length
                : (lightboxIndex + 1) % galleryItems.length
        setLightboxIndex(newIndex)
        setSelectedItem(galleryItems[newIndex])
    }

    return (
        <section id="galeria" className="py-20 bg-[#F8F6F3]">
            <div className="container mx-auto px-4 md:px-6">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <span className="inline-block rounded-full bg-[#1F4D2B]/10 px-4 py-1.5 text-sm font-medium text-[#1F4D2B] mb-4">
                        {t("Galería", "Gallery")}
                    </span>
                    <h2 className="font-heading text-3xl font-bold text-[#1F4D2B] sm:text-4xl lg:text-5xl mb-4">
                        {t("Nuestra Historia en Imágenes", "Our Story in Images")}
                    </h2>
                    <p className="mx-auto max-w-2xl text-[#5a7d65] text-lg">
                        {t(
                            "Descubra nuestro proceso de producción, desde el campo hasta su mesa, a través de nuestra galería multimedia.",
                            "Discover our production process, from field to table, through our multimedia gallery.",
                        )}
                    </p>
                </div>

                {/* Main Carousel */}
                <div className="relative px-12">
                    <Carousel
                        opts={{
                            align: "start",
                            loop: true,
                        }}
                        className="w-full"
                    >
                        <CarouselContent className="-ml-4">
                            {galleryItems.map((item, index) => (
                                <CarouselItem key={index} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                                    <div
                                        className="group relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer"
                                        onClick={() => openLightbox(item, index)}
                                    >
                                        {item.type === "image" ? (
                                            <Image
                                                src={item.thumbnail || "/placeholder.svg"}
                                                alt={t(item.titleES, item.titleEN)}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        ) : (
                                            <video
                                                src={item.thumbnail}
                                                muted
                                                loop
                                                autoPlay
                                                playsInline
                                                preload="auto"
                                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        )}
                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#1F4D2B]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                        {/* Video Play Icon */}
                                        {item.type === "video" && (
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F2C66D] text-[#1F4D2B] shadow-lg transition-transform group-hover:scale-110">
                                                    <Play className="h-7 w-7 ml-1" fill="currentColor" />
                                                </div>
                                            </div>
                                        )}

                                        {/* Title */}
                                        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                            <p className="text-white font-semibold text-sm">{t(item.titleES, item.titleEN)}</p>
                                            <span className="text-white/70 text-xs uppercase tracking-wide">
                                                {item.type === "video" ? t("Video", "Video") : t("Imagen", "Image")}
                                            </span>
                                        </div>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="left-0 bg-[#1F4D2B] text-white border-none hover:bg-[#1F4D2B]/90" />
                        <CarouselNext className="right-0 bg-[#1F4D2B] text-white border-none hover:bg-[#1F4D2B]/90" />
                    </Carousel>
                </div>

                {/* Thumbnail Grid for Quick Preview */}
                <div className="mt-8 flex flex-wrap justify-center gap-2">
                    {galleryItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => openLightbox(item, index)}
                            className={cn(
                                "relative h-16 w-16 overflow-hidden rounded-lg border-2 transition-all hover:scale-105",
                                "border-transparent hover:border-[#F2C66D]",
                            )}
                        >
                            {item.type === "image" ? (
                                <Image
                                    src={item.thumbnail || "/placeholder.svg"}
                                    alt={t(item.titleES, item.titleEN)}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <video
                                    src={item.thumbnail}
                                    muted
                                    loop
                                    autoPlay
                                    playsInline
                                    preload="auto"
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                            )}
                            {item.type === "video" && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                    <Play className="h-4 w-4 text-white" fill="white" />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={closeLightbox}>
                    {/* Close Button */}
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                        <X className="h-6 w-6" />
                    </button>

                    {/* Previous Button */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            navigateLightbox("prev")
                        }}
                        className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                        <ChevronLeft className="h-6 w-6" />
                    </button>

                    {/* Next Button */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            navigateLightbox("next")
                        }}
                        className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                        <ChevronRight className="h-6 w-6" />
                    </button>

                    {/* Content */}
                    <div className="relative max-h-[85vh] max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
                        {selectedItem.type === "image" ? (
                            <div className="relative aspect-video w-full">
                                <Image
                                    src={selectedItem.src || "/placeholder.svg"}
                                    alt={t(selectedItem.titleES, selectedItem.titleEN)}
                                    fill
                                    className="object-contain rounded-lg"
                                />
                            </div>
                        ) : (
                            <div className="relative aspect-video w-full">
                                <video
                                    src={selectedItem.src}
                                    controls
                                    autoPlay
                                    muted
                                    playsInline
                                    loop
                                    poster="/placeholder.jpg"
                                    className="h-full w-full rounded-lg bg-black"
                                />
                            </div>
                        )}

                        {/* Caption */}
                        <div className="mt-4 text-center">
                            <h3 className="text-white text-xl font-semibold">{t(selectedItem.titleES, selectedItem.titleEN)}</h3>
                            <p className="text-white/60 text-sm mt-1">
                                {lightboxIndex + 1} / {galleryItems.length}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}
