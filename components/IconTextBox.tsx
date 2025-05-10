import { LucideIcon } from "lucide-react";
import React from "react";
import Link from "next/link";

interface IconTextBoxProps {
  title: string;
  subtitle?: string;
  Icon: LucideIcon;
  slug: string;
}
const IconTextBox = ({ title, subtitle, Icon, slug }: IconTextBoxProps) => {
  return (
    <li className="flex-1">
      <Link
        className="hover:opacity-50 flex flex-col text-center lg:text-left lg:flex-row items-center gap-2 p-5 rounded-md bg-[#f46494]"
        href={`/${slug}`}
      >
        <Icon className="h-6 w-6 lg:h-8 lg:w-8" />
        <div className="hidden md:inline">
          <p className="text-xl ">{title}</p>
          <p className="text-xs font-extralight">{subtitle}</p>
        </div>
      </Link>
    </li>
  );
};

export default IconTextBox;
