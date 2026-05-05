import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { colors } from '../src/styles/theme';

export default function Login() {
  const router = useRouter();
  const [nip, setNip] = useState('');
  const [nama, setNama] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskMate</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan NIP Anda"
        value={nip}
        onChangeText={setNip}
      />

      <TextInput
        style={styles.input}
        placeholder="Masukkan Nama Anda"
        value={nama}
        onChangeText={setNama}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          if (!nip || !nama) return alert('Isi dulu!');
          router.replace('/(tabs)');
        }}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  input: {
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
});