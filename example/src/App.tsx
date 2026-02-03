import { Text, View, StyleSheet } from 'react-native';
import { multiply } from 'nitro-objc';
import { useRef } from 'react';

export default function App() {
  const result = useRef(multiply(2, 3));

  return (
    <View style={styles.container}>
      <Text>Result: {result.current}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
