import type { Metadata } from "next";
import { DesignGallery } from "@/components/DesignGallery";
import { Tags } from "@/components/Status";
import { DESIGN_SETS, DESIGN_TOOLS } from "@/data/design";

export const metadata: Metadata = {
  title: "Graphic design portfolio",
  description: "Graphic design by Sajan Maharjan in Nepal: logos, brand sheets, social campaigns, menus, print, photo retouching and web design for hotels, travel and local brands.",
  alternates: { canonical: "/design/" },
};

export default function DesignPage() {
  return (
    <>
      <div className="page border-b border-line py-16 text-center sm:py-20">
        <div className="wrap">
          <h1 className="text-6xl sm:text-8xl">Graphic design</h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">Selected work for hotels, resorts, travel companies and local brands. I started as a graphic designer and still design what I build.</p>
          <div className="mt-6 flex justify-center">
            <Tags items={DESIGN_TOOLS} />
          </div>
        </div>
      </div>
      <div className="wrap py-10 sm:py-14">
        <DesignGallery sets={DESIGN_SETS} />
      </div>
    </>
  );
}
