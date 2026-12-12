"use client";

export default function SearchInput({
  onSearch,
}: {
  onSearch: (val: string) => void;
}) {
  return (
    <div className="mb-5">
      <input
        type="text"
        className="form-control form-control-lg"
        placeholder="Search posts..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}
