import { Heart } from "lucide-react";
import espritLibreLogo from "@/assets/esprit-libre-logo-white.svg.asset.json";
import cciAuraLogo from "@/assets/cci-aura-logo.png.asset.json";

interface Company {
  name: string;
  logo: string;
  director: string;
  website: string;
  wide?: boolean;
  dark?: boolean;
}

const CompanyCarousel = () => {
  const companies: Company[] = [
    {
      name: "Esprit Libre Voyages",
      logo: espritLibreLogo.url,
      director: "David Monavon",
      website: "https://www.espritlibrevoyages.com/",
      dark: true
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
      name: "CCI Auvergne-Rhône-Alpes",
      logo: cciAuraLogo.url,
      director: "",
      website: "https://www.auvergne-rhone-alpes.cci.fr/",
      wide: true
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
    }
  ];

  return (
    <section className="py-12 bg-secondary rounded-3xl mx-4 md:mx-8 lg:mx-16 -mt-8 relative z-10 shadow-glow-secondary">
      {/* Title */}
      <div className="flex items-center justify-center gap-3 mb-10">
        <Heart className="w-6 h-6 text-white fill-white" />
        <h2 className="text-2xl md:text-3xl font-bold text-white">
          Ils nous font confiance
        </h2>
        <Heart className="w-6 h-6 text-white fill-white" />
      </div>
      
      {/* Logos */}
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 justify-items-center items-start">
          {companies.map((company) => (
            <a
              key={company.name}
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center group transition-transform duration-300 hover:scale-110"
            >
              <div className={`rounded-xl p-3 shadow-md ${company.dark ? "bg-primary" : "bg-white/95"}`}>
                <img
                  src={company.logo}
                  alt={`Logo ${company.name}`}
                  className={company.wide
                    ? "h-8 md:h-9 lg:h-10 w-auto object-contain max-w-[150px] md:max-w-[180px] lg:max-w-[210px]"
                    : "h-10 md:h-12 lg:h-14 w-auto object-contain max-w-[70px] md:max-w-[90px] lg:max-w-[100px]"}
                />
              </div>
              {(company.name === "Rosalog" || company.name === "#FeeCommTuVeux" || company.name === "Up Neo") && (
                <span className="text-xs font-medium text-white/90 mt-2">
                  {company.name === "Up Neo" ? "Up Néo" : company.name}
                </span>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyCarousel;