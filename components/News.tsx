// components/HorizontalCards.tsx
"use client";
import { Card, CardHeader, CardBody } from "@heroui/react";

type Item = {
  id: string;
  title: string;
  description?: string;
  image?: string; // URL gambar (opsional)
};

type HorizontalCardsProps = {
  items: Item[];
  className?: string;
  cardMinWidthRem?: number; // default 16rem
  showControls?: boolean; // default true
};

export default function News({
  items,
  className,
  cardMinWidthRem = 16,
}: HorizontalCardsProps) {
  return (
    <div className={`py-5 ${className}`}>
      <p className="font-bold mb-3">Berita Terkini</p>
      <div
        className="
          flex gap-4 overflow-x-auto scroll-smooth py-3
        "
        aria-label="Horizontal card scroller"
      >
        {items.map((item) => (
          <Card
            key={item.id}
            isHoverable
            className="snap-start shrink-0"
            style={{ width: `${cardMinWidthRem}rem` }} // hindari bentrok dengan max-w-[100px]
          >
            {item.image && (
              <img
                src={item.image}
                alt={item.title}
                className="h-40 w-full object-cover"
              />
            )}

            <CardHeader className="min-w-0">
              <p className="line-clamp-2 text-base font-semibold leading-tight">
                {item.title}
              </p>
            </CardHeader>

            {item.description && (
              <CardBody className="text-sm text-foreground-500">
                {item.description}
              </CardBody>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
