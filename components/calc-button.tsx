import { Pressable, Text } from 'react-native';
import { clsx } from 'clsx';

interface Props {
  label: string;
  type?: 'number' | 'operator' | 'action';
  span?: boolean;
  onPress?: () => void;
}

export default function CalcButton({ label, type = 'number', span, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: span ? 2 : 1,
      }}
      className={clsx(
        'h-full w-full items-center justify-center rounded-3xl active:opacity-60',
        type === 'number' && 'bg-[#2B2B2B]',
        type === 'operator' && 'bg-[#F3A23A]',
        type === 'action' && 'bg-[#4A4A4A]'
      )}>
      <Text
        className={clsx('text-4xl text-white', type === 'operator' && 'font-semibold text-black')}>
        {label}
      </Text>
    </Pressable>
  );
}
