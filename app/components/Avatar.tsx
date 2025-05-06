import { rings } from "@dicebear/collection";
import { createAvatar } from "@dicebear/core";
import Image from "next/image";
import React from "react";

interface AvatarProps {
  seed?: string;
  className?: string;
}

const Avatar = ({ seed = "Alex", className }: AvatarProps) => {
  const avatar = createAvatar(rings, {
    seed,
    // ... other options
  });
  const svg = avatar.toString();

  const dataUrl = `data:image/svg+xml;base64,${Buffer.from(svg).toString(
    "base64"
  )}`;

  return (
    <Image
      src={dataUrl}
      alt="user Avatar"
      width={100}
      height={100}
      className={className}
    />
  );
};

export default Avatar;
