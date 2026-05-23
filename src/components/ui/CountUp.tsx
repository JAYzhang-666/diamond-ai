import { useCountUp } from '../../hooks/useCountUp';

interface Props {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export default function CountUp({ value, suffix = '', decimals = 1, className = '' }: Props) {
  const display = useCountUp(value);
  return (
    <span className={`font-tabular ${className}`}>
      {display.toFixed(decimals)}{suffix}
    </span>
  );
}
