import { View, Text, Animated } from 'react-native';
import { useEffect, useRef } from 'react';

interface Props {
  expression: string;
  value: string;
  justCalculated: boolean;
}

export default function Display({ expression, value, justCalculated }: Props) {
  const cursorOpacity = useRef(new Animated.Value(1)).current;

  // Cursor blink animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(cursorOpacity, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(cursorOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  // Show cursor unless we just calculated
  const showCursor = !justCalculated;

  return (
    <View className="justify-end flex-1 px-6 pb-10 bg-zinc-900">
      {/* Expression row */}
      <View className="mb-3 h-[60%] flex-row items-center justify-end">
        <Text numberOfLines={1} adjustsFontSizeToFit className="font-normal text-9xl text-zinc-200">
          {expression}
        </Text>

        {showCursor && (
          <Animated.View
            style={{ opacity: cursorOpacity }}
            className="ml-1 h-32 w-[2px] bg-white"
          />
        )}
      </View>

      {/* Value preview */}

      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        className="h-[20%] text-right text-6xl font-medium text-zinc-400">
        {value || null}
      </Text>
    </View>
  );
}
