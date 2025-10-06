import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';
import { useUser } from '../contexts/UserContext';
import { colors } from '../theme/colors';

const UserSetup: React.FC = () => {
  const { setUsername, setPerfil } = useUser();
  const [tempUsername, setTempUsername] = useState('');
  const [tempPerfil, setTempPerfil] = useState('');

  const handleSave = () => {
    if (!tempUsername.trim() || !tempPerfil.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    setUsername(tempUsername);
    setPerfil(tempPerfil);
    Alert.alert('Sucesso', 'Informações salvas com sucesso!');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Configuração do Usuário</Text>
        <Text style={styles.subtitle}>Configure suas informações pessoais</Text>
      </View>
      
      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nome de Usuário:</Text>
          <TextInput
            style={styles.input}
            value={tempUsername}
            onChangeText={setTempUsername}
            placeholder="Digite seu nome de usuário"
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Perfil:</Text>
          <TextInput
            style={styles.input}
            value={tempPerfil}
            onChangeText={setTempPerfil}
            placeholder="Digite seu perfil"
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Salvar Configurações</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.secondary,
    padding: 30,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: colors.primary,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.text,
    textAlign: 'center',
    fontWeight: '500',
  },
  form: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
  },
  inputGroup: {
    marginBottom: 25,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: colors.primary,
  },
  input: {
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    backgroundColor: colors.surface,
    color: colors.text,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    color: colors.textDark,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default UserSetup;
