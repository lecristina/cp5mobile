import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Switch,
  ScrollView
} from 'react-native';
import { useUsuario } from '../hooks/useUsuario';
import { useUser } from '../contexts/UserContext';
import { colors } from '../theme/colors';

const Formulario: React.FC = () => {
  const {
    id,
    setId,
    nome,
    setNome,
    email,
    setEmail,
    idade,
    setIdade,
    ativo,
    setAtivo,
    inserir,
    limparCampos
  } = useUsuario();

  const { username, perfil } = useUser();
  const [loading, setLoading] = useState(false);

  const handleSalvar = async () => {
    if (!nome.trim() || !email.trim() || idade <= 0) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos obrigatórios');
      return;
    }

    setLoading(true);
    try {
      await inserir();
      Alert.alert('Sucesso', 'Usuário salvo com sucesso!');
    } catch (error) {
      Alert.alert('Erro', 'Erro ao salvar usuário');
    } finally {
      setLoading(false);
    }
  };

  const handleLimpar = () => {
    limparCampos();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Formulário de Usuário</Text>
        <View style={styles.userInfoContainer}>
          <Text style={styles.userInfo}>Usuário: {username}</Text>
          <Text style={styles.userInfo}>Perfil: {perfil}</Text>
        </View>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ID:</Text>
          <TextInput
            style={styles.input}
            value={id.toString()}
            onChangeText={(text) => setId(parseInt(text) || 0)}
            keyboardType="numeric"
            placeholder="Digite o ID"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nome:</Text>
          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
            placeholder="Digite o nome"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email:</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Digite o email"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Idade:</Text>
          <TextInput
            style={styles.input}
            value={idade.toString()}
            onChangeText={(text) => setIdade(parseInt(text) || 0)}
            keyboardType="numeric"
            placeholder="Digite a idade"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Status:</Text>
          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>{ativo ? 'Ativo' : 'Inativo'}</Text>
            <Switch
              value={ativo}
              onValueChange={setAtivo}
              trackColor={{ false: colors.surfaceLight, true: colors.primary }}
              thumbColor={ativo ? colors.secondary : colors.textSecondary}
            />
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.saveButton]}
            onPress={handleSalvar}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Salvando...' : 'Salvar'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.clearButton]}
            onPress={handleLimpar}
          >
            <Text style={styles.buttonText}>Limpar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.secondary,
    padding: 25,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: colors.primary,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 15,
    textAlign: 'center',
  },
  userInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  userInfo: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '600',
  },
  form: {
    padding: 25,
  },
  inputGroup: {
    marginBottom: 25,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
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
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
  },
  switchLabel: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  button: {
    flex: 1,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 8,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
  },
  saveButton: {
    backgroundColor: colors.success,
  },
  clearButton: {
    backgroundColor: colors.error,
  },
  buttonText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Formulario;
