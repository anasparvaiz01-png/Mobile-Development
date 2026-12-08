
import { StyleSheet, Text, View } from 'react-native';

export default function MenuCard({ name, price }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.details}>
          Fresh & Delicious 🌸
        </Text>
      </View>

      <Text style={styles.price}>Rs. {price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginVertical: 8,
    backgroundColor: 'moccasin',
    borderRadius: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'saddlebrown',
  },
  details: {
    fontSize: 13,
    color: 'peru',
    marginTop: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'darkgoldenrod',
  },
});
