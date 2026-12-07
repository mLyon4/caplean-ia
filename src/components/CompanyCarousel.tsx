import { Heart } from "lucide-react";
import espritLibreLogo from "@/assets/esprit-libre-logo.svg.asset.json";
import cciAuraLogo from "@/assets/cci-aura-logo.png.asset.json";

interface Company {
  name: string;
  logo: string;
  director: string;
  website: string;
  wide?: boolean;
}

const CompanyCarousel = () => {
  const companies: Company[] = [
    {
      name: "Esprit Libre Voyages",
      logo: espritLibreLogo.url,
      director: "David Monavon",
      website: "https://www.espritlibrevoyages.com/"
    },
    {
      name: "AC2R",
      logo: "/lovable-uploads/39196d8c-0542-406b-b7ad-51e771eae56a.png",
      director: "Anne-Gaëlle Roux",
      website: "https://www.ac2r.com/"
    },
    {
      name: "ZDEC",
      logo: "/lovable-uploads/abec6c71-f519-4115-a580-545944c988d5.png",
      director: "Rami Bouchedda",
      website: "https://www.perica.fr/annuaires/zdec/"
    },
    {
      name: "Up Neo",
      logo: "/lovable-uploads/46aedefe-2d5e-46ce-b22d-3a151da26b60.png",
      director: "Céline Mansuy Ferreira",
      website: "https://up-neo.com/"
    },
    {
      name: "Fireco",
      logo: "/lovable-uploads/fe2cff57-abcf-43b0-b42c-910b0cb4f724.png",
      director: "Quentin Forgeot",
      website: "https://fireco.agency/"
    },
    {
      name: "Rosalog",
      logo: "/lovable-uploads/dac45283-edcc-4cc4-a4f0-94ddaa97836f.png",
      director: "Samuel Robert",
      website: "https://rosalog.com/"
    },
    {
      name: "#FeeCommTuVeux",
      logo: "/lovable-uploads/feecommtuveux-logo.jpg",
      director: "Coralie Moiny",
      website: "https://feecommtuveux.fr/"
    },
    {
      name: "CCI Auvergne-Rhône-Alpes",
      logo: cciAuraLogo.url,
      director: "",
      website: "https://www.auvergne-rhone-alpes.cci.fr/",
      wide: true
    }
  ];

  return (
    <section className="py-12 bg-secondary rounded-3xl mx-4 md:mx-8 lg:mx-16 -mt-8 relative z-10 shadow-glow-secondary">
      {/* Title */}
      <div className="flex items-center justify-center gap-3 mb-10 px-4">
        <Heart className="w-5 h-5 shrink-0 text-secondary-foreground fill-secondary-foreground" />
        <h2 className="text-2xl md:text-3xl font-bold text-secondary-foreground text-center">
          Ils nous font confiance
        </h2>
        <Heart className="w-5 h-5 shrink-0 text-secondary-foreground fill-secondary-foreground" />
      </div>
      
      {/* Logos */}
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6 md:gap-x-8 md:gap-y-8">
          {companies.map((company) => (
            <a
              key={company.name}
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 flex-col items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-secondary"
            >
              <div className="flex h-24 md:h-28 w-full items-center justify-center bg-card rounded-lg p-3 md:p-4 shadow-sm">
                <img
                  src={company.logo}
                  alt={`Logo ${company.name}`}
                  className={company.wide
                    ? "w-full h-auto max-h-12 object-contain"
                    : "h-14 md:h-16 w-auto max-w-full object-contain"}
                />
              </div>
                <span className="text-xs md:text-sm font-medium text-secondary-foreground text-center leading-snug">
                  {company.name === "Up Neo" ? "Up Néo" : company.name}
                </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyCarousel;