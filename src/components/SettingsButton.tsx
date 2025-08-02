import Link from "next/link";
import { Cog6ToothIcon } from "@heroicons/react/24/solid";

export default function SettingsButton() {
  return (
    <Link href="/firebird">
      <button
        className="fixed top-6 right-6 bg-white text-[#1e0bd0] p-3 rounded-full shadow-lg hover:bg-gray-100 transition"
        aria-label="Configurações"
      >
        <Cog6ToothIcon className="h-6 w-6" />
      </button>
    </Link>
  );
}
