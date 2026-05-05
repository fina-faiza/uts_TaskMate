import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../styles/theme';

export default function NodeItem({ item, onPress }: any) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.box}>
        <Text style={styles.text}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.primary,
    padding: 15,
    marginVertical: 6,
    borderRadius: 10,
    elevation: 3,
  },
  text: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: colors.text,
  },
});