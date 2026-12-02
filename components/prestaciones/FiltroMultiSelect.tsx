"use client";

import { memo, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export type FiltroMultiSelectOption = { id: string; label: string };

type FiltroMultiSelectProps = {
  options: FiltroMultiSelectOption[];
  selected: string[];
  onToggle: (id: string) => void;
  triggerLabel: string;
  searchPlaceholder: string;
  triggerClassName?: string;
  contentClassName?: string;
  onClear: () => void;
  clearDisabled?: boolean;
  onApply: () => void;
  applyDisabled?: boolean;
};

// El texto de búsqueda vive acá para que escribir no redibuje la tabla de prestaciones.
export const FiltroMultiSelect = memo(function FiltroMultiSelect({
  options,
  selected,
  onToggle,
  triggerLabel,
  searchPlaceholder,
  triggerClassName,
  contentClassName,
  onClear,
  clearDisabled,
  onApply,
  applyDisabled,
}: FiltroMultiSelectProps) {
  const [search, setSearch] = useState("");

  const filteredOptions = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, search]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className={`${triggerClassName ?? ""} justify-between`}>
          <span className="truncate text-left">{triggerLabel}</span>
          <ChevronDown className="ml-2 h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className={`${contentClassName ?? ""} p-2`}>
        <Input
          placeholder={searchPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-2"
        />
        <div className="max-h-[320px] overflow-y-auto space-y-2">
          {filteredOptions.map((opt) => (
            <label key={opt.id} className="flex items-center gap-2 text-sm">
              <Checkbox checked={selected.includes(opt.id)} onCheckedChange={() => onToggle(opt.id)} />
              <span className="truncate">{opt.label}</span>
            </label>
          ))}
          {filteredOptions.length === 0 && <p className="text-sm text-muted-foreground">Sin resultados</p>}
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <Button variant="ghost" size="sm" onClick={onClear} disabled={clearDisabled}>
            Limpiar
          </Button>
          <Button variant="default" size="sm" onClick={onApply} disabled={applyDisabled}>
            Aplicar
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
});
