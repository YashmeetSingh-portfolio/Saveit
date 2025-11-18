import { StyleSheet, View } from 'react-native';
import BalanceCard from '@/components/ui/BalanceCard';

export default function HomeScreen() {
  return (
    <View style={styles.Screen}>
      <View style={styles.BalanceCardContainer}>
        <BalanceCard />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  Screen: {
    flex: 1,
    backgroundColor: '#21014aff',
    alignItems: 'center',
  },

  BalanceCardContainer: {
    marginTop: 60,
    width: '100%',
    alignItems: 'center',
  },
});
