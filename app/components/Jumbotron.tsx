import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { FormEvent } from "react";
import Avatar from "./Avatar";

interface JumbotronProps {
  title: string;
  description: string;
  chatBotName: string;
  exampleText?: string;
  hasInput?: boolean;
  buttonTitle?: string;
  placeHolderText?: string;
  onChange: (e: string) => void;
  handleSubmit?: (e: FormEvent) => void;
}

const Jumbotron = ({
  title,
  description,
  chatBotName,
  exampleText,
  buttonTitle = "Button Title",
  hasInput = false,
  placeHolderText = "PlaceHolder Text",
  onChange,
  handleSubmit,
}: JumbotronProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-10 md:flex-row md:space-x-10 rounded-md m-10 bg-white ">
      <Avatar />
      <div className="p-5">
        <h1 className="text-xl lg:text-3xl font-semibold">{title}</h1>
        <h2 className="font-light">{description}</h2>
        {hasInput && (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col md:flex-row gap-5 items-center mt-5"
          >
            <Input
              type="text"
              value={chatBotName}
              onChange={(e) => onChange(e.target.value)}
              required
              className="max-w-lg"
              placeholder={placeHolderText}
            />
            <Button type="submit" variant="secondary">
              {buttonTitle}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Jumbotron;
