import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { FlatList } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
// import ThemeToggle from '../../components/ThemeToggle';
import PersonCard from '../../components/PersonCard/PersonCard';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import AppHeader from '../../components/header/AppHeader';
import FloatingActionButton from '../../components/fab/FloatingActionButton';
import EmptyState from './EmptyState';
import AddPersonModal from './AddPersonModal';
import { Person } from '../../models/Person';
import { addPerson, getAllPersons } from '../../db/personRepo';
// import { styles } from './HomeScreen.styles';
import { Screen } from '../../ui/Screen';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const [people, setPeople] = useState<Person[]>([]);
  const [isAddModalVisible, setAddModalVisible] = useState(false);

  const loadPersons = useCallback(async () => {
    const data = await getAllPersons();
    setPeople(data);
  }, []);

  useEffect(() => {
    loadPersons();
  }, [loadPersons]);

  const renderHeader = useCallback(
    () => (
      <AppHeader
        title="RelationMemory"
      />
    ), []
  )

  useLayoutEffect(() => {
    navigation.setOptions({
      header: renderHeader,
    });
  }, [navigation, renderHeader]);

  const handleAddPerson = async (form: {
    nickname: string;
    name?: string;
  }) => {
    const newPerson: Person = {
      id: Date.now().toString(),
      nickname: form.nickname,
      name: form.name,
      createdAt: Date.now(),
    };

    // 1. Persist to SQLite
    await addPerson(newPerson);

    // 2. Update UI (optimistic, no reload needed)
    setPeople(prev => [newPerson, ...prev]);

    // 3. Close modal
    setAddModalVisible(false);
  };


  return (
    <Screen>
      {people.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={people}
          contentContainerStyle={{
            marginTop: theme.spacing.md,
            paddingBottom: 96, // FAB + breathing room
          }}
          renderItem={({ item }) => (
            <PersonCard person={item} onPress={() =>
              navigation.navigate('PersonDetail', {
                personId: item.id,
                name: item.nickname,
              })
            }
              onAddInteraction={() =>
                navigation.navigate('InteractionDetail', {
                  personId: item.id,
                  personName: item.nickname,
                })
              }
            />
          )}
        />
      )}
      {/* <ThemeToggle /> */}
      <FloatingActionButton
        onPress={() => {
          console.log('Add new person');
          setAddModalVisible(true);
        }}
      />

      <AddPersonModal
        visible={isAddModalVisible}
        onClose={() => setAddModalVisible(false)}
        onSave={handleAddPerson}
      />
    </Screen>
  );
}

export default HomeScreen;