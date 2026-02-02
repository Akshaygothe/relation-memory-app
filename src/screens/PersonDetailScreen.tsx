import React, { useCallback, useLayoutEffect, useState } from 'react';
import { FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../theme/ThemeContext';
import InteractionItem from '../components/InteractionItem/InteractionItem';
import AppHeader from '../components/header/AppHeader';
import BackButton from '../components/header/BackButton';
import { getInteractionsByPerson, getTodayInteraction } from '../db/interactionRepo';
import { Interaction } from '../models/Interaction';
import InteractionsEmptyState from './PersonDetail/InteractionsEmptyState';
import FloatingActionButton from '../components/fab/FloatingActionButton';
import { useFocusEffect } from '@react-navigation/native';
// import { styles } from './PersonDetailScreen.styles';
import { Screen } from '../ui/Screen';

type Props = NativeStackScreenProps<RootStackParamList, 'PersonDetail'>;

const PersonDetailScreen: React.FC<Props> = ({ navigation, route }) => {
  const { theme } = useTheme();
  const { personId, name } = route.params;
  console.log('PDS personId: ', personId);
  console.log('PDS name: ', name);

  const [interactions, setInteractions] = useState<Interaction[]>([]);

  const loadInteractions = useCallback(async () => {
    const data = await getInteractionsByPerson(personId);
    console.log('data: ', data);
    setInteractions(data);
  }, [personId]);

  useFocusEffect(
    useCallback(() => {
      loadInteractions();
    }, [loadInteractions])
  );

  const renderHeader = useCallback(
    () => (
      <AppHeader
        title={name}
        left={<BackButton />}
      />
    ), [name]
  )

  useLayoutEffect(() => {
    navigation.setOptions({
      header: renderHeader,
    });
  }, [navigation, renderHeader]);

  const handleAddInteraction = async () => {
    const todayInteraction = await getTodayInteraction(personId);

    if (todayInteraction) {
      console.log('todayInteraction present');
      navigation.navigate('InteractionDetail', {
        personId: personId,
        personName: name,
        interactionId: todayInteraction.id,
      });
    } else {
      console.log('todayInteraction not present');

      navigation.navigate('InteractionDetail', {
        personId: personId,
        personName: name,
      });
    }
  };

  return (
    <Screen>
      {interactions.length === 0 ? (
        <InteractionsEmptyState />
      ) : (
        <FlatList
          data={interactions}
          keyExtractor={item => item.id}
          contentContainerStyle={{
            marginTop: theme.spacing.md,
            paddingBottom: 96,
          }}
          renderItem={({ item }) => (
            <InteractionItem
              interaction={item}
              onPress={() =>
                navigation.navigate('InteractionDetail', {
                  personId,
                  personName: name,
                  interactionId: item.id,
                })
              }
            />
          )}
        />
      )}

      <FloatingActionButton
        icon="edit-note"
        onPress={handleAddInteraction}
      />

    </Screen>
  );
};

export default PersonDetailScreen;
