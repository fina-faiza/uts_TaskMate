import { View, FlatList, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { organization } from '../../src/data/organizationData';
import NodeItem from '../../src/components/NodeItem';
import { colors } from '../../src/styles/theme';

export default function Dashboard() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>DevNusa Task</Text>
        <TouchableOpacity onPress={() => router.replace('/login')}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={organization}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NodeItem
            item={item}
            onPress={() =>
              router.push({
                pathname: '/(tabs)/detail',
                params: { data: JSON.stringify(item) },
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  logout: {
    color: colors.danger,
    fontWeight: 'bold',
  },
});