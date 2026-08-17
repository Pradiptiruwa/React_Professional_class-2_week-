type Props = {
  number1: number;
  number2: number;
};

export const Addition = ({ number1, number2 }: Props) => {
  return (
    <h2>
      Addition: {number1 + number2}
    </h2>
  );
};
