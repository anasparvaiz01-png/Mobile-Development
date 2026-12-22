
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function MenuCard({
  name,
  price,
  selected,
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        selected && styles.selectedCard,
      ]}
    >
      <View style={styles.details}>
        <Text style={styles.name}>{name}</Text>

        <Text style={styles.price}>
          Rs. {price}
        </Text>
      </View>

      <Text style={styles.hint}>
        {selected ? '✓ Selected' : 'Tap to select'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 6,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'transparent',
    elevation: 3,
  },

  selectedCard: {
    borderColor: 'seagreen',
    backgroundColor: '#E8F5E9',
  },

  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'saddlebrown',
  },

  price: {
    fontSize: 16,
    color: 'darkgoldenrod',
    fontWeight: 'bold',
  },

  hint: {
    marginTop: 8,
    color: 'seagreen',
    fontSize: 13,
  },
});
