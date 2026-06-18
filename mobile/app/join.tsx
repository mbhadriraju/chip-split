import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { Input } from '@/components/Input';
import { Screen } from '@/components/Screen';
import { theme } from '@/constants/theme';
import { useGame } from '@/context/GameContext';
import { joinGame as joinGameApi } from '@/lib/api';
import { isApiNotImplemented, joinLocalGame } from '@/lib/demo';

export default function JoinGameScreen() {
  const router = useRouter();
  const { game, setGame, setCurrentPlayerId } = useGame();
  const [code, setCode] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleJoin = async () => {
    if (!code.trim()) {
      Alert.alert('Enter a game code');
      return;
    }
    if (!playerName.trim()) {
      Alert.alert('Enter your name');
      return;
    }

    setLoading(true);
    const payload = {
      code: code.trim().toUpperCase(),
      playerName: playerName.trim(),
    };

    try {
      const joined = await joinGameApi(payload);
      setGame(joined);
      const me = joined.players.find(
        (p) => p.name.toLowerCase() === payload.playerName.toLowerCase(),
      );
      if (me) setCurrentPlayerId(me.id);
      router.push(`/game/${joined.id}/lobby`);
    } catch (error) {
      if (isApiNotImplemented(error) && game?.code === payload.code) {
        const joined = joinLocalGame(game, payload);
        setGame(joined);
        const me = joined.players.find(
          (p) => p.name.toLowerCase() === payload.playerName.toLowerCase(),
        );
        if (me) setCurrentPlayerId(me.id);
        router.push(`/game/${joined.id}/lobby`);
      } else if (isApiNotImplemented(error)) {
        Alert.alert(
          'Game not found',
          'Start the server and create a game first, or ask the host to share their code after creating on this device.',
        );
      } else {
        Alert.alert('Could not join game', String(error));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen scroll>
      <Header title="Join game" showBack />

      <View style={styles.form}>
        <Input
          label="Game code"
          value={code}
          onChangeText={setCode}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={6}
        />
        <Input
          label="Your name"
          value={playerName}
          onChangeText={setPlayerName}
          autoCapitalize="words"
          autoCorrect={false}
        />
      </View>

      <Button label="Join" onPress={handleJoin} loading={loading} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xxl,
  },
});
