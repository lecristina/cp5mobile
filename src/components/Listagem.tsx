import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  RefreshControl
} from 'react-native';
import { useUsuario } from '../hooks/useUsuario';
import { useUser } from '../contexts/UserContext';
import UsuarioItem from './UsuarioItem';
import { Usuario } from '../types/Usuario';
import { colors } from '../theme/colors';

const Listagem: React.FC = () => {
  const { lista, carregar, apagar } = useUsuario();
  const { username, perfil } = useUser();
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const carregarUsuarios = async () => {
    setLoading(true);
    try {
      await carregar();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao carregar usuários');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await carregar();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao recarregar usuários');
    } finally {
      setRefreshing(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await apagar(id);
      Alert.alert('Sucesso', 'Usuário excluído com sucesso!');
    } catch (error) {
      Alert.alert('Erro', 'Erro ao excluir usuário');
    }
  };

  const renderItem = ({ item }: { item: Usuario }) => (
    <UsuarioItem usuario={item} onDelete={handleDelete} />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Nenhum usuário encontrado</Text>
      <TouchableOpacity style={styles.refreshButton} onPress={carregarUsuarios}>
        <Text style={styles.refreshButtonText}>Recarregar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Lista de Usuários</Text>
        <View style={styles.userInfoContainer}>
          <Text style={styles.userInfo}>Usuário: {username}</Text>
          <Text style={styles.userInfo}>Perfil: {perfil}</Text>
        </View>
        <View style={styles.countContainer}>
          <Text style={styles.count}>Total: {lista.length} usuários</Text>
        </View>
      </View>

      <FlatList
        data={lista}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#007AFF']}
            tintColor="#007AFF"
          />
        }
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={lista.length === 0 ? styles.emptyList : styles.list}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.reloadButton}
          onPress={carregarUsuarios}
          disabled={loading}
        >
          <Text style={styles.reloadButtonText}>
            {loading ? 'Carregando...' : 'Recarregar Lista'}
          </Text>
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
    marginBottom: 10,
  },
  userInfo: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '600',
  },
  countContainer: {
    backgroundColor: colors.primary,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  count: {
    fontSize: 16,
    color: colors.textDark,
    fontWeight: 'bold',
  },
  list: {
    paddingBottom: 20,
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 50,
  },
  emptyText: {
    fontSize: 20,
    color: colors.textSecondary,
    marginBottom: 30,
    textAlign: 'center',
    fontWeight: '600',
  },
  refreshButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
  },
  refreshButtonText: {
    color: colors.textDark,
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer: {
    padding: 25,
    backgroundColor: colors.surface,
    borderTopWidth: 2,
    borderTopColor: colors.border,
  },
  reloadButton: {
    backgroundColor: colors.success,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
  },
  reloadButtonText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Listagem;
