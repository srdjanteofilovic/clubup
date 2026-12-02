import { MemberParentData } from "@/app/schema";

type ParentSearchPreviewProps = {
  searchedParent: MemberParentData;
  onSelectParent: (parent: MemberParentData) => void;
};

function ParentSearchPreview({
  searchedParent,
  onSelectParent,
}: ParentSearchPreviewProps) {
  function handleOnSelectParent() {
    onSelectParent(searchedParent);
  }

  return (
    <button
      type="button"
      onClick={handleOnSelectParent}
      className="w-full px-4 py-3 text-left hover:bg-primary-50 transition-colors cursor-pointer"
    >
      <p className="font-medium text-gray-800">
        {searchedParent.firstName} {searchedParent.lastName}
      </p>
      <p className="text-sm text-gray-500">{searchedParent.email}</p>
    </button>
  );
}

export default ParentSearchPreview;
