import React from "react";
import { EcommerceStore } from "./EcommerceStore";

interface CategoryShellPageProps {
  categoryKey: string;
}

function CategoryShellPage({ categoryKey }: CategoryShellPageProps) {
  return <EcommerceStore initialPage={categoryKey} />;
}

export function BestOffersPage() {
  return <CategoryShellPage categoryKey="best-offers" />;
}

export function SmartphonePage() {
  return <CategoryShellPage categoryKey="smartphone" />;
}

export function LaptopPage() {
  return <CategoryShellPage categoryKey="laptop" />;
}

export function TabletPage() {
  return <CategoryShellPage categoryKey="tablet" />;
}

export function ConsolePage() {
  return <CategoryShellPage categoryKey="console" />;
}

export function SmartwatchPage() {
  return <CategoryShellPage categoryKey="smartwatch" />;
}

export function AudioPage() {
  return <CategoryShellPage categoryKey="audio" />;
}

export function AppliancesPage() {
  return <CategoryShellPage categoryKey="appliances" />;
}

export function MorePage() {
  return <CategoryShellPage categoryKey="more" />;
}

export function getCategoryPageElement(categoryKey: string) {
  switch (categoryKey) {
    case "best-offers":
      return <BestOffersPage />;
    case "smartphone":
      return <SmartphonePage />;
    case "laptop":
      return <LaptopPage />;
    case "tablet":
      return <TabletPage />;
    case "console":
      return <ConsolePage />;
    case "smartwatch":
      return <SmartwatchPage />;
    case "audio":
      return <AudioPage />;
    case "appliances":
      return <AppliancesPage />;
    case "more":
      return <MorePage />;
    default:
      return <CategoryShellPage categoryKey={categoryKey} />;
  }
}
