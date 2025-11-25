import Display from 'components/display';
import Keypad from 'components/keypad';
import { useCalculator } from 'hooks/use-calculator';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BasicCalculator() {
  const {
    expression,
    result,
    append,
    clear,
    calculate,
    deleteLast,
    percent,
    appendParenthesis,
    justCalculated,
  } = useCalculator();

  return (
    <SafeAreaView className="flex-1 bg-zinc-900">
      <View className="flex-[4] justify-end">
        <Display expression={expression} value={result} justCalculated={justCalculated} />
      </View>

      {/* Pass handlers into keypad */}
      <View className="flex-[6] justify-end">
        <Keypad
          append={append}
          clear={clear}
          calculate={calculate}
          deleteLast={deleteLast}
          percent={percent}
          appendParenthesis={appendParenthesis}
        />
      </View>
    </SafeAreaView>
  );
}
