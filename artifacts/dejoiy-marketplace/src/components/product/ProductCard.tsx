import { motion } from "framer-motion";
import { Link } from "wouter";
import { ShoppingCart, Star, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@workspace/api-client-react/src/generated/api.schemas";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const isExpress = product.deliveryType === "same_day" || product.deliveryType === "one_day";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative flex flex-col rounded-2xl border border-border/50 bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 overflow-hidden h-full"
    >
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-muted/30">
        <Link href={`/product/${product.id}`}>
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </Link>
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isExpress && (
            <Badge className="bg-accent text-[#0B2D5B] hover:bg-accent border-none font-semibold shadow-sm">
              ⚡ {product.deliveryType === "same_day" ? "Same Day" : "1-Day"} Delivery
            </Badge>
          )}
          {product.isDigital && (
            <Badge variant="secondary" className="shadow-sm font-medium">
              📱 Digital Product
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Seller Info */}
        <div className="flex items-center gap-2">
          <Link href={`/seller/${product.sellerId}`} className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
            {product.sellerName}
            {product.sellerRating >= 4.5 && <CheckCircle className="w-3 h-3 text-secondary" />}
          </Link>
          <div className="flex items-center gap-0.5 text-xs text-yellow-500 font-medium">
            <Star className="w-3 h-3 fill-current" />
            <span>{product.rating}</span>
            <span className="text-muted-foreground">({product.reviewCount})</span>
          </div>
        </div>

        {/* Title */}
        <Link href={`/product/${product.id}`} className="group-hover:text-primary transition-colors">
          <h3 className="font-semibold text-foreground line-clamp-2 leading-tight">
            {product.name}
          </h3>
        </Link>

        {/* Spacer to push pricing to bottom */}
        <div className="flex-1" />

        {/* Pricing & Actions */}
        <div className="flex items-center justify-between gap-2 mt-auto pt-2 border-t border-border/50">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-primary font-poppins leading-none">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through font-medium">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <Button 
            size="icon" 
            className="rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white shrink-0 transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}