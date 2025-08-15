"use client";
import Image from "next/image";
import React from "react";
import { Slide } from "react-slideshow-image";

export default function ImageSlider() {
  const slideImages = [
    {
      url: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      caption: "Slide 1",
    },
    {
      url: "https://images.unsplash.com/photo-1643321613180-68d62b93cb79?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      caption: "Slide 2",
    },
    {
      url: "https://images.unsplash.com/photo-1699026631644-1022744095d3?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      caption: "Slide 3",
    },
  ];

  return (
    <div className="slide-container">
      <Slide autoplay={true} indicators={true} infinite duration={3000}>
        {slideImages.map((slideImage, index) => (
          <div key={index} className="p-3">
            <div className="p-3 relative w-full h-[250px]">
              <Image
                src={slideImage.url}
                fill
                alt="image"
                className="object-cover rounded-xl"
              />
            </div>
          </div>
        ))}
      </Slide>
    </div>
  );
}
