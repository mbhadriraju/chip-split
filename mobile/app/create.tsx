import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { Input } from '@/components/Input';
import { Screen } from '@/components/Screen';
import { theme } from '@/constants/theme';
import { useGame } from '@/context/GameContext';
import { createGame as createGameApi } from '@/lib/api';
import { createLocalGame, isApiNotImplemented } from '@/lib/demo';

export default function CreateGameScreen() {
  const router = useRouter();
  const { setGame, setCurrentPlayerId } = useGame();
  const [hostName, setHostName] = useState('');
  const [buyIn, setBuyIn] = useState('');
  const [playerCount, setPlayerCount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    const amount = parseFloat(buyIn);
    const count = parseInt(playerCount, 10);

    if (!hostName.trim()) {
      Alert.alert('Enter your name');
      return;
    }
    if (!amount || amount <= 0) {
      Alert.alert('Enter a valid buy-in amount');
      return;
    }
    if (!count || count < 2) {
      Alert.alert('Need at least 2 players');
      return;
    }

    setLoading(true);
    const payload = {
      hostName: hostName.trim(),
      buyInAmount: amount,
      playerCount: count,
    };

    try {
      const game = await createGameApi(payload);
      setGame(game);
      setCurrentPlayerId(game.players[0].id);
      router.push(`/game/${game.id}/lobby`);
    } catch (error) {
      if (isApiNotImplemented(error)) {
        const game = createLocalGame(payload);
        setGame(game);
        setCurrentPlayerId(game.players[0].id);
        router.push(`/game/${game.id}/lobby`);
      } else {
        Alert.alert('Could not create game', String(error));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen scroll>
      <Header title="Create game" showBack />

      <View style={styles.form}>
        <Input
          label="Your name"
          value={hostName}
          onChangeText={setHostName}
          autoCapitalize="words"
          autoCorrect={false}
        />
        <Input
          label="Buy-in per player"
          value={buyIn}
          onChangeText={setBuyIn}
          keyboardType="decimal-pad"
          placeholder="20"
        />
        <Input
          label="Expected players"
          value={playerCount}
          onChangeText={setPlayerCount}
          keyboardType="number-pad"
          placeholder="6"
          hint="Includes you. Others can join with your game code."
        />
      </View>

      <Button label="Create" onPress={handleCreate} loading={loading} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xxl,
  },
});
