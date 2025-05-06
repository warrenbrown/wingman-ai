import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React from "react";
import Avatar from "./Avatar";

interface JumbotronProps {
  title: string;
  description: string;
  exampleText?: string;
  hasInput?: boolean;
  buttonTitle?: string;
  placeHolderText?: string;
}

const Jumbotron = ({
  title,
  description,
  exampleText,
  buttonTitle = "Button Title",
  hasInput = false,
  placeHolderText = "PlaceHolder Text",
}: JumbotronProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-10 md:flex-row md:space-x-10 rounded-md m-10 bg-white ">
      <Avatar />
      <div className="p-5">
        <h1 className="text-xl lg:text-3xl font-semibold">{title}</h1>
        <h2 className="font-light">{description}</h2>
        {hasInput && (
          <form className="flex flex-col md:flex-row gap-5 items-center mt-5">
            <Input
              type="text"
              required
              className="max-w-lg"
              placeholder={placeHolderText}
            />
            <Button variant="secondary">{buttonTitle}</Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Jumbotron;
