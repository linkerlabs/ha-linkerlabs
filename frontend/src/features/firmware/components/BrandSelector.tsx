import React from "react";
import { getFriendlyBrand } from "@/core/utils/formatters";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface BrandSelectorProps {
  selectedBrand: string;
  availableBrands: string[];
  brandDescriptorsMap?: Record<string, string>;
  disabled?: boolean;
  onBrandChange: (brand: string) => void;
}

export const BrandSelector: React.FC<BrandSelectorProps> = ({
  selectedBrand,
  availableBrands,
  brandDescriptorsMap = {},
  disabled = false,
  onBrandChange,
}) => {
  const brandOptions = React.useMemo(() => {
    const raw = availableBrands.length > 0 ? availableBrands : [selectedBrand];
    return Array.from(new Set(raw));
  }, [availableBrands, selectedBrand]);

  const currentLabel =
    brandDescriptorsMap[selectedBrand.toLowerCase()] ||
    getFriendlyBrand(selectedBrand);

  return (
    <div>
      <label className="text-xs font-semibold text-ha-muted mb-1.5 block">
        HVAC Protocol Engine
      </label>
      <Select
        value={selectedBrand}
        disabled={disabled}
        onValueChange={onBrandChange}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select HVAC brand">
            {currentLabel}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {brandOptions.map((brand) => (
            <SelectItem key={brand} value={brand}>
              {brandDescriptorsMap[brand.toLowerCase()] ||
                getFriendlyBrand(brand)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
