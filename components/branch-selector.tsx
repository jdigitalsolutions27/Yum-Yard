"use client";

import { branches } from "@/data/branches";
import { useAppState } from "@/components/providers";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function BranchSelector() {
  const { selectedBranchId, setSelectedBranchId } = useAppState();

  return (
    <Select onValueChange={setSelectedBranchId} value={selectedBranchId}>
      <SelectTrigger className="h-10 min-w-[170px] rounded-full bg-white/70 text-xs font-semibold tracking-[0.16em]">
        <SelectValue placeholder="Select branch" />
      </SelectTrigger>
      <SelectContent>
        {branches.map((branch) => (
          <SelectItem key={branch.id} value={branch.id}>
            {branch.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
