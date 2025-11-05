import { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { FilterX } from "lucide-react";

export const FilterPanel = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({});
  const [filterOptions, setFilterOptions] = useState({
    end_years: [],
    regions: [],
    topics: [],
    sectors: [],
    pestles: [],
    sources: [],
    swots: [],
    countries: [],
    cities: [],
  });

  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/data/filters');
        const data = await response.json();
        setFilterOptions(data);
      } catch (error) {
        console.error('Failed to fetch filter options:', error);
      }
    };

    fetchFilterOptions();
  }, []);

  const handleSelectChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilters = () => {
    onFilterChange(filters);
  };

  const handleClearFilters = () => {
    setFilters({});
    onFilterChange({});
  };

  const filterCategories = [
    { label: "End Year", name: "end_year", options: filterOptions.end_years || [] },
    { label: "Topic", name: "topic", options: filterOptions.topics || [] },
    { label: "Sector", name: "sector", options: filterOptions.sectors || [] },
    { label: "Region", name: "region", options: filterOptions.regions || [] },
    { label: "PESTLE", name: "pestle", options: filterOptions.pestles || [] },
    { label: "Source", name: "source", options: filterOptions.sources || [] },
    { label: "SWOT", name: "swot", options: filterOptions.swots || [] },
    { label: "Country", name: "country", options: filterOptions.countries || [] },
    { label: "City", name: "city", options: filterOptions.cities || [] },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="p-6 bg-gradient-to-br from-card to-card/80 border-border/50">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Filters</h2>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary" onClick={handleClearFilters}>
            <FilterX className="w-4 h-4 mr-2" />
            Clear All
          </Button>
        </div>

        <div className="space-y-4">
          {filterCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Label className="text-sm text-muted-foreground mb-2 block">
                {category.label}
              </Label>
              <Select onValueChange={(value) => handleSelectChange(category.name, value)} value={filters[category.name] || ''}>
                <SelectTrigger className="bg-background/50 border-border focus:border-primary">
                  <SelectValue placeholder={`Select ${category.label}`} />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {category.options.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </motion.div>
          ))}
        </div>

        <Button className="w-full mt-6 bg-primary hover:bg-primary/90" onClick={handleApplyFilters}>
          Apply Filters
        </Button>
      </Card>
    </motion.div>
  );
};
