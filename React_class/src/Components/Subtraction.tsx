type Props = {
  number1: number;
  number2: number;
};

export const Subtraction = ({ number1, number2 }: Props) => {
  return (
    <h2>
      Subtraction: {number1 - number2}
    </h2>
  );
};