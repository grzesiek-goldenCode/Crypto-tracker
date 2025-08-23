import { ArrowUp, ArrowDown } from "lucide-react";
import { SortVariants } from "../utils/apiTypeDeclaration";

type SortButtonProps = {
  sortType: SortVariants;
  onClick: (operation: SortVariants) => void;
};

export default function SortButton({ sortType, onClick }: SortButtonProps) {
  return (
    <button
      className="transition-transform active:translate-y-1 active:scale-90"
      onClick={() => onClick(sortType)}
    >
      {sortType.includes("Dsc") ? ( //Check for arrow direction
        <ArrowDown size={20} />
      ) : (
        <ArrowUp size={20} />
      )}
    </button>
  );
}
