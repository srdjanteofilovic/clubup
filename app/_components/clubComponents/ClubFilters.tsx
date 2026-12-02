import { LayoutList, List } from "lucide-react";
import Button from "../ui/Button";

function ClubFilters() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button type="icon">
        <LayoutList width={22} />
      </Button>

      <Button type="iconSecondary">
        <List width={22} />
      </Button>
    </div>
  );
}

export default ClubFilters;
