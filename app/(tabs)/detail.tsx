import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { colors } from '../../src/styles/theme';

export default function Detail() {
  const { data } = useLocalSearchParams();
  
  let division;
  try {
    division = JSON.parse(data as string);
  } catch (e) {
    division = { name: 'Data Tidak Ditemukan', members: [] };
  }

  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <ScrollView style={styles.container}>
      {/* SEKARANG SUDAH SAMA DENGAN INDEX.TSX */}
      <View style={styles.header}>
        <Text style={styles.title}>Job Task Analysis</Text>
      </View>
      
      <View style={styles.outerBorder}>
        <View style={styles.headerRow}>
          <Text style={styles.headerLabel}>DIVISION</Text>
          <Text style={styles.headerValue}>{division.name}</Text>
        </View>
      </View>

      {division.members.map((member: any) => (
        <View key={member.id} style={styles.memberSection}>
          <TouchableOpacity onPress={() => toggle(member.id)} style={styles.memberTrigger}>
            <View style={styles.roleBox}>
              <Text style={styles.roleLabel}>ROLE: </Text>
              <Text style={[styles.roleValue, { color: colors.primary }]}>{member.role}</Text>
            </View>
            <Text style={styles.memberName}>
              {openId === member.id ? '▼ ' : '▶ '} {member.name}
            </Text>
          </TouchableOpacity>

          {openId === member.id && (
            <View style={styles.tableBody}>
              <Text style={[styles.dutyHeader, { backgroundColor: colors.primary + '20' }]}>
                DUTY 1: PRIMARY RESPONSIBILITIES
              </Text>
              
              {member.tasks.map((task: any, index: number) => (
                <View key={task.id} style={styles.taskCard}>
                  <View style={styles.row}>
                    <Text style={[styles.cellLabel, { backgroundColor: colors.primary + '10' }]}>TASK {index + 1}</Text>
                    <Text style={styles.cellValue}>{task.title}</Text>
                  </View>
                  
                  <View style={styles.subRow}>
                    <View style={styles.subCell}>
                      <Text style={styles.miniLabel}>FREQUENCY</Text>
                      <Text style={styles.miniValue}>{task.frequency}</Text>
                    </View>
                    <View style={[styles.subCell, { borderLeftWidth: 1, borderColor: colors.primary }]}>
                      <Text style={styles.miniLabel}>DIFFICULTY</Text>
                      <Text style={[styles.miniValue, 
                        task.difficulty === 'Tinggi' ? {color: colors.danger} : {color: '#333'}
                      ]}>
                        {task.difficulty}
                      </Text>
                    </View>
                  </View>

                  <View style={[styles.row, { borderTopWidth: 1, borderColor: colors.primary }]}>
                    <Text style={[styles.cellLabel, { backgroundColor: colors.primary + '10' }]}>SKILLS</Text>
                    <Text style={styles.cellValue}>{task.skill}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      ))}
      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: colors.background,
  },
  // Header dan Title disamakan dengan index.tsx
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
  outerBorder: {
    borderWidth: 1.5,
    borderColor: colors.primary,
    marginBottom: 15,
    borderRadius: 4,
    overflow: 'hidden',
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
  },
  headerLabel: {
    width: 80,
    padding: 8,
    fontWeight: 'bold',
    backgroundColor: colors.primary + '15',
    borderRightWidth: 1.5,
    borderColor: colors.primary,
    fontSize: 10,
  },
  headerValue: {
    flex: 1,
    padding: 8,
    fontSize: 11,
    fontWeight: 'bold',
    color: '#333',
  },
  memberSection: {
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: '#FFF',
    borderRadius: 6,
    overflow: 'hidden',
  },
  memberTrigger: {
    padding: 10,
    backgroundColor: '#FFF',
  },
  roleBox: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  roleLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#777',
  },
  roleValue: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  memberName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  tableBody: {
    borderTopWidth: 1.5,
    borderColor: colors.primary,
  },
  dutyHeader: {
    padding: 6,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 10,
    borderBottomWidth: 1,
    borderColor: colors.primary,
    color: colors.primary,
  },
  taskCard: {
    borderBottomWidth: 2,
    borderColor: colors.primary,
  },
  row: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
  },
  subRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: colors.primary,
    backgroundColor: '#FDFDFD',
  },
  cellLabel: {
    width: 60,
    padding: 8,
    fontWeight: 'bold',
    fontSize: 9,
    borderRightWidth: 1,
    borderColor: colors.primary,
    textAlign: 'center',
    color: colors.primary,
  },
  cellValue: {
    flex: 1,
    padding: 8,
    fontSize: 10,
    color: '#444',
  },
  subCell: {
    flex: 1,
    padding: 5,
    alignItems: 'center',
  },
  miniLabel: {
    fontSize: 7,
    color: '#888',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  miniValue: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#333',
  },
});
