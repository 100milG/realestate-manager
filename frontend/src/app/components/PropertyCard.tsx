import { motion } from "motion/react";
import { MapPin, TrendingUp, Wifi, GraduationCap, Heart } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Link } from "react-router";
import { useState } from "react";

interface PropertyCardProps {
  id: string;
  image: string;
  title: string;
  location: string;
  price: string;
  matchPercentage: number;
  aiExplanation: string;
  connectivity?: string;
  schools?: string;
  internet?: string;
  appreciation?: string;
  featured?: boolean;
}

export function PropertyCard({
  id,
  image,
  title,
  location,
  price,
  matchPercentage,
  aiExplanation,
  connectivity,
  schools,
  internet,
  appreciation,
  featured = false,
}: PropertyCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group relative"
    >
      <Link to={`/property/${id}`}>
        <div className="bg-card rounded-2xl overflow-hidden border border-silver/20 shadow-sm hover:shadow-xl hover:border-silver/40 transition-all duration-500">
          {/* Image */}
          <div className="relative h-64 overflow-hidden">
            <ImageWithFallback
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Match Badge */}
            <div className="absolute top-4 right-4">
              <Badge className="bg-primary text-primary-foreground px-3 py-1.5 text-sm backdrop-blur-sm border border-silver/30">
                {matchPercentage}% Match
              </Badge>
            </div>

            {/* Save Button */}
            <Button
              size="icon"
              variant="ghost"
              className="absolute top-4 left-4 bg-background/20 backdrop-blur-md hover:bg-background/40 rounded-full"
              onClick={(e) => {
                e.preventDefault();
                setIsSaved(!isSaved);
              }}
            >
              <Heart
                className={`w-5 h-5 transition-all ${
                  isSaved ? "fill-red-500 text-red-500" : "text-white"
                }`}
              />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            <div>
              <h3 className="text-lg mb-1 line-clamp-1">{title}</h3>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4" />
                <span className="line-clamp-1">{location}</span>
              </div>
            </div>

            <div className="text-2xl">{price}</div>

            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {aiExplanation}
            </p>

            {/* Infrastructure Indicators */}
            {(connectivity || schools || internet || appreciation) && (
              <div className="grid grid-cols-2 gap-2 pt-2">
                {connectivity && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span>{connectivity}</span>
                  </div>
                )}
                {schools && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <span>{schools}</span>
                  </div>
                )}
                {internet && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                      <Wifi className="w-4 h-4" />
                    </div>
                    <span>{internet}</span>
                  </div>
                )}
                {appreciation && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <span className="font-medium">{appreciation}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
