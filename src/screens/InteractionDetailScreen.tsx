import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { View, TextInput } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../theme/ThemeContext';
import { styles } from './InteractionDetailScreen.styles';
import InteractionIntensityHeader from '../components/InteractionIntensityHeader';
import { IntensitySheet } from '../components/IntensitySheet';
import AppHeader from '../components/header/AppHeader';
import BackButton from '../components/header/BackButton';
import { createInteraction, getInteractionById, getTodayInteraction, updateInteraction } from '../db/interactionRepo';
import { InteractionIntensity } from '../models/Interaction';
import InteractionSaveStatus from '../components/InteractionSaveStatus';
import { Screen } from '../ui/Screen';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'InteractionDetail'
>;

const InteractionDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { theme } = useTheme();
  const { personId, personName, interactionId: routeInteractionId } = route.params;
  console.log('personId: ', personId);
  console.log('personName: ', personName);
  const [interactionId, setInteractionId] = useState<string | null>(null);

  const [note, setNote] = useState('');
  const [intensity, setIntensity] = useState<InteractionIntensity>('medium');
  const [sheetVisible, setSheetVisible] = useState(false);
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    console.log('running 1st useEffect');
    const loadInteraction = async () => {
      // MODE B: Open specific interaction
      if (routeInteractionId) {
        const existing = await getInteractionById(routeInteractionId);
        if (existing) {
          setInteractionId(existing.id);
          setNote(existing.note);
          setIntensity(existing.intensity);
        }
        return;
      }

      // MODE A: Daily interaction
      const today = await getTodayInteraction(personId);
      console.log('today: ', today);
      if (today) {
        setInteractionId(today.id);
        setNote(today.note);
        setIntensity(today.intensity);
      } else {
        const newId = Date.now().toString();
        const now = Date.now();

        await createInteraction({
          id: newId,
          personId,
          note: '',
          intensity: 'medium',
          createdAt: now,
        });

        setInteractionId(newId);
        setNote('');
        setIntensity('medium');
      }
    };

    loadInteraction();
  }, [personId, routeInteractionId]);

  // 🔁 Auto-save (debounced)
  useEffect(() => {
    console.log('running 2nd useEffect');
    if (!interactionId) return;

    if (saveTimeout.current) {
      clearTimeout(saveTimeout.current);
    }

    setSaveStatus('saving');

    saveTimeout.current = setTimeout(() => {
      updateInteraction(interactionId, note, intensity)
        .then(() => setSaveStatus('saved'))
        .catch(console.error);
    }, 800);

    return () => {
      if (saveTimeout.current) {
        clearTimeout(saveTimeout.current);
      }
    };
  }, [note, intensity, interactionId]);

  const openIntensitySelector = useCallback(() => {
    console.log('Header pressed');
    setSheetVisible(true);
  }, []);

  const renderHeader = useCallback(
    () => (
      <AppHeader
        title={personName}
        left={<BackButton />}
        right={
          <View style={styles.headerRight}>
            <InteractionSaveStatus status={saveStatus} />
            <InteractionIntensityHeader
              intensity={intensity}
              onPress={openIntensitySelector}
            />
          </View>
        }
      />
    ), [personName, intensity, saveStatus, openIntensitySelector]
  )

  useLayoutEffect(() => {
    navigation.setOptions({
      header: renderHeader,
    });
  }, [navigation, renderHeader]);

  return (
    <>
      <Screen>
        {/* Editable note */}
        <TextInput
          value={note}
          onChangeText={setNote}
          multiline
          autoFocus
          placeholder="Write what you remember from this interaction..."
          placeholderTextColor={theme.colors.secondaryText}
          style={[
            styles.textInput,
            {
              color: theme.colors.primaryText,
              fontSize: theme.typography.body.fontSize,
              lineHeight: theme.typography.body.lineHeight,
            },
          ]}
        />
      </Screen>

      <IntensitySheet
        visible={sheetVisible}
        value={intensity}
        onSelect={setIntensity}
        onClose={() => setSheetVisible(false)}
      />
    </>
  );
};

export default InteractionDetailScreen;
