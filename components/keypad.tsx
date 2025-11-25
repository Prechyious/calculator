import { View } from 'react-native';
import CalcButton from './calc-button';

interface Props {
  append: (v: string) => void;
  clear: () => void;
  calculate: () => void;
  deleteLast: () => void;
  percent: () => void;
  appendParenthesis: () => void;
}

export default function Keypad({
  append,
  clear,
  calculate,
  deleteLast,
  percent,
  appendParenthesis,
}: Props) {
  // Button layout as a grid
  const buttons: {
    label: string;
    type?: 'number' | 'operator' | 'action';
    onPress: () => void;
    span?: boolean;
  }[][] = [
    [
      { label: 'AC', type: 'action', onPress: clear },
      { label: '( )', type: 'action', onPress: appendParenthesis },
      { label: '%', type: 'action', onPress: percent },
      { label: '÷', type: 'operator', onPress: () => append('÷') },
    ],
    [
      { label: '7', onPress: () => append('7') },
      { label: '8', onPress: () => append('8') },
      { label: '9', onPress: () => append('9') },
      { label: '×', type: 'operator', onPress: () => append('×') },
    ],
    [
      { label: '4', onPress: () => append('4') },
      { label: '5', onPress: () => append('5') },
      { label: '6', onPress: () => append('6') },
      { label: '-', type: 'operator', onPress: () => append('-') },
    ],
    [
      { label: '1', onPress: () => append('1') },
      { label: '2', onPress: () => append('2') },
      { label: '3', onPress: () => append('3') },
      { label: '+', type: 'operator', onPress: () => append('+') },
    ],
    [
      { label: '0', onPress: () => append('0') },
      { label: '.', onPress: () => append('.') },
      { label: '⌫', type: 'action', onPress: deleteLast },
      { label: '=', type: 'operator', onPress: calculate },
    ],
  ];

  return (
    <View className="justify-center flex-1 px-4 py-2">
      {buttons.map((row, i) => (
        <View key={i} className="flex-row flex-1 gap-4 mb-4">
          {row.map((btn, j) => (
            <CalcButton
              key={j}
              label={btn.label}
              type={btn.type as any}
              onPress={btn.onPress}
              span={btn.span}
            />
          ))}
        </View>
      ))}
    </View>
  );
}
