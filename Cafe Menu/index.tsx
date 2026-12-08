
import MenuCard from '@/components/MenuCard';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

const MENU = [
  { id: '1', name: 'Chicken Burger', price: 350 },
  { id: '2', name: 'Samosa', price: 40 },
  { id: '3', name: 'Tea', price: 60 },
  { id: '4', name: 'Fries', price: 120 },
  { id: '5', name: 'Cold Drink', price: 100 },
];

export default function Home() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAddItem = () => {
    setCount(count + 1);
    setTotal(total + 100);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>☕✨</Text>
      <Text style={styles.title}>Brewtopia Cafe ☕</Text>
      <Text style={styles.subtitle}>
        🌸 Sip, Relax & Enjoy! 🥐
      </Text>

      <Text style={styles.menuTitle}>Our Menu 🍽️</Text>

      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard name={item.name} price={item.price} />
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.summary}>Items: {count}</Text>
        <Text style={styles.summary}>Total: Rs. {total}</Text>

        <View style={styles.buttonRow}>
          <Pressable style={styles.addButton} onPress={handleAddItem}>
            <Text style={styles.buttonText}>Add Item +</Text>
          </Pressable>

          <Pressable style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.buttonText}>Clear Order</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 56,
    backgroundColor: 'ivory',
  },
  emoji: {
    fontSize: 45,
    textAlign: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'saddlebrown',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: 'darkgoldenrod',
    marginTop: 10,
    textAlign: 'center',
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'saddlebrown',
    marginTop: 30,
    marginBottom: 10,
  },
  footer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: 'tan',
  },
  summary: {
    fontSize: 18,
    marginBottom: 4,
    color: 'saddlebrown',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    gap: 10,
  },
  addButton: {
    flex: 1,
    backgroundColor: 'seagreen',
    padding: 12,
    borderRadius: 8,
  },
  clearButton: {
    flex: 1,
    backgroundColor: 'firebrick',
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
