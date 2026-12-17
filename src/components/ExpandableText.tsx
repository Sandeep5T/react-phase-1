import { useState } from "react";

interface ExpandableTextProps {
  children: string;
  maxChars?: number;
}

const ExpandableText = ({ children, maxChars = 100 }: ExpandableTextProps) => {
  const [charactersToShow, setCharactersToShow] = useState(maxChars);
  return (
    <>
      <span>{children.substring(0, charactersToShow)}</span>
      {charactersToShow < children.length && (
        <>
          <span>...</span>
          <button onClick={() => setCharactersToShow(children.length)}>
            More
          </button>
        </>
      )}
      {charactersToShow === children.length && (
        <button onClick={() => setCharactersToShow(maxChars)}>Less</button>
      )}
    </>
  );
};

export default ExpandableText;
