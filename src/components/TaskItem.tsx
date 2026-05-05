import { View, Text } from 'react-native';

export default function TaskItem({ task }: any) {
  return (
    <View style={{ marginLeft: 10 }}>
      <Text>- {task}</Text>
    </View>
  );
}