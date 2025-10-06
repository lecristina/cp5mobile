import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert
} from 'react-native';
import { Usuario } from '../types/Usuario';
import { colors } from '../theme/colors';

interface UsuarioItemProps {
  usuario: Usuario;
  onDelete: (id: number) => void;
}

const UsuarioItem: React.FC<UsuarioItemProps> = ({ usuario, onDelete }) => {
  const handleDelete = () => {
    Alert.alert(
      'Confirmar Exclusão',
      `Deseja realmente excluir o usuário ${usuario.nome}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => onDelete(usuario.id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.id}>#{usuario.id}</Text>
        <View style={[styles.statusBadge, usuario.ativo ? styles.ativo : styles.inativo]}>
          <Text style={styles.statusText}>
            {usuario.ativo ? '✅ Ativo' : '❌ Inativo'}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.field}>
          <Text style={styles.label}>Nome:</Text>
          <Text style={styles.value}>{usuario.nome}</Text>
        </View>
        
        <View style={styles.field}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{usuario.email}</Text>
        </View>
        
        <View style={styles.field}>
          <Text style={styles.label}>Idade:</Text>
          <Text style={styles.value}>{usuario.idade} anos</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={handleDelete}
      >
        <Text style={styles.deleteButtonText}>Excluir</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    margin: 15,
    padding: 20,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  id: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  ativo: {
    backgroundColor: colors.success,
  },
  inativo: {
    backgroundColor: colors.error,
  },
  statusText: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 12,
  },
  content: {
    marginBottom: 15,
  },
  field: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'center',
  },
  label: {
    fontWeight: 'bold',
    color: colors.primary,
    width: 100,
    fontSize: 16,
  },
  value: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    fontWeight: '500',
  },
  deleteButton: {
    backgroundColor: colors.error,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  deleteButtonText: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default UsuarioItem;
