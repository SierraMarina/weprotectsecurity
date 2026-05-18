type SplitTextProps = {
  text: string;
};

const SplitText: React.FC<SplitTextProps> = ({ text }) => {
  const middle = Math.floor(text.length / 2);

  let right = middle;
  let left = middle;
  let index;

  // Search for the nearest whitespace on the right side
  while (right < text.length && text[right] !== " ") {
    right++;
  }

  // Search for the nearest whitespace on the left side
  while (left > 0 && text[left] !== " ") {
    left--;
  }

  // Determine the closer whitespace and use it for the split
  if (right - middle < middle - left) {
    index = right;
  } else {
    index = left;
  }

  // If no whitespace was found on either side, default to the middle
  if (index === 0 || index === text.length) {
    index = middle;
  }

  const firstPart = text.substring(0, index);
  const secondPart = text.substring(index + 1);

  return (
    <>
      {firstPart}
      <br />
      {secondPart}
    </>
  );
};

export default SplitText;
