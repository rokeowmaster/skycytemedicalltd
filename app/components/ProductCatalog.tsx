"use client";

import Image from "next/image";
import { useState } from "react";

const categories = ["All products", "Protection", "Equipment", "Diagnostics", "Lab essentials"] as const;
type Category = (typeof categories)[number];

const products: {
  name: string;
  category: Exclude<Category, "All products">;
  description: string;
  image: string;
  label: string;
  tone: string;
}[] = [
  {
    name: "Examination Gloves",
    category: "Protection",
    description: "Reliable everyday protection for clinical teams.",
    image: "/product1.jpg",
    label: "Care essentials",
    tone: "mint",
  },
  {
    name: "Surgical Face Masks",
    category: "Protection",
    description: "Comfortable, practical protection for daily use.",
    image: "/mask.jpg",
    label: "Personal protection",
    tone: "blue",
  },
  {
    name: "Protective Gowns",
    category: "Protection",
    description: "Lightweight coverage for clinical environments.",
    image: "/gown.png",
    label: "Personal protection",
    tone: "peach",
  },
  {
    name: "Blood Pressure Monitor",
    category: "Equipment",
    description: "An easy-to-use monitor for routine readings.",
    image: "/bp-monitor.webp",
    label: "Clinical equipment",
    tone: "blue",
  },
  {
    name: "First Aid Kit",
    category: "Equipment",
    description: "An essential kit for everyday preparedness.",
    image: "/first-aid-kit.webp",
    label: "Care essentials",
    tone: "mint",
  },
  {
    name: "Laboratory Microscope",
    category: "Equipment",
    description: "An essential instrument for laboratory work.",
    image: "/microscope-clean.png",
    label: "Laboratory equipment",
    tone: "mint",
  },
  {
    name: "Pulse Oximeter",
    category: "Diagnostics",
    description: "A compact device for spot-check monitoring.",
    image: "/oximeter.jpg",
    label: "Diagnostic tools",
    tone: "peach",
  },
  {
    name: "Digital Thermometer",
    category: "Diagnostics",
    description: "A practical essential for routine temperature checks.",
    image: "/thermometer.webp",
    label: "Diagnostic tools",
    tone: "mint",
  },
  {
    name: "Vacutainer Tubes",
    category: "Lab essentials",
    description: "Colour-coded tubes for everyday sample collection.",
    image: "/vacuntainers.jpg",
    label: "Laboratory supplies",
    tone: "blue",
  },
];

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState<Category>("All products");
  const visibleProducts =
    activeCategory === "All products"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <>
      <div className="product-toolbar">
        <div className="category-list" role="group" aria-label="Filter products by category">
          {categories.map((category) => (
            <button
              className={`category-button${activeCategory === category ? " is-active" : ""}`}
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
              {category === "All products" && <span className="category-count">{products.length}</span>}
            </button>
          ))}
        </div>
        <span className="product-count" aria-live="polite">
          Showing <strong>{visibleProducts.length}</strong> products
        </span>
      </div>
      <div className="product-grid">
        {visibleProducts.map((product) => (
          <article className="product-card" key={product.name}>
            <a
              className={`product-image ${product.tone}`}
              href="#contact"
              aria-label={`Ask us about ${product.name}`}
            >
              <span className="product-label">{product.label}</span>
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 600px) 90vw, (max-width: 960px) 45vw, 23vw"
                className="product-photo"
              />
              <span className="product-arrow" aria-hidden="true">↗</span>
            </a>
            <div className="product-info">
              <div>
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
              <a className="product-quote" href="#contact" aria-label={`Request a quote for ${product.name}`}>
                Ask us <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="catalog-footer">
        <span>Can’t find what you’re looking for?</span>
        <a className="text-link" href="#contact">Tell us what you need <span aria-hidden="true">→</span></a>
      </div>
    </>
  );
}
