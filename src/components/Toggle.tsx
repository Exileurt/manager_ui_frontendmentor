import { memo } from "react";

interface ToggleProps {
  isActive: boolean;
  onToggle: () => void;
}

const Toggle = memo(function Toggle({ isActive, onToggle }: ToggleProps) {
  return (
    <div
      onClick={onToggle}
      className={`w-10 h-6 rounded-full cursor-pointer transition-colors duration-300 flex items-center px-1
        ${isActive ? "bg-red-500" : "bg-gray-300"}`}
    >
      <div
        className={`w-4 h-4 bg-white rounded-full shadow transition-transform duration-300
          ${isActive ? "translate-x-4" : "translate-x-0"}`}
      />
    </div>
  );
});

export default Toggle;
