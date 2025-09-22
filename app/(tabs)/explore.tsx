import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';
import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function TabTwoScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Explore Dishes
        </ThemedText>
      </ThemedView>
      <ThemedText>Browse popular dishes from our menu.</ThemedText>

      <FlatList
        style={{ marginTop: 10 }}
        data={popularDishes}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <View style={styles.listItemHeader}>
              <Text style={styles.listItemName}>{item.name}</Text>
              <Text style={styles.listItemPrice}>${item.price.toFixed(2)}</Text>
            </View>
            <Text style={styles.listItemDescription}>{item.description}</Text>
          </View>
        )}
      />
    </ThemedView>
  );
}

const popularDishes = [
  { id: '1', name: 'Margherita Pizza', description: 'Classic with basil and mozzarella', price: 14.0 },
  { id: '2', name: 'Spaghetti Bolognese', description: 'Rich beef ragù and parmesan', price: 16.0 },
  { id: '3', name: 'Tiramisu', description: 'Coffee-soaked dessert with mascarpone', price: 7.5 },
  { id: '4', name: 'Grilled Salmon', description: 'Lemon butter sauce, veggies', price: 19.5 },
  { id: '5', name: 'Caprese Salad', description: 'Tomato, mozzarella, basil', price: 8.0 },
];

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  separator: {
    height: 8,
  },
  listItem: {
    backgroundColor: '#f6f6f7',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
    padding: 12,
  },
  listItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  listItemName: {
    fontSize: 16,
    fontWeight: '600',
  },
  listItemPrice: {
    fontSize: 16,
    fontWeight: '600',
  },
  listItemDescription: {
    color: '#5f5f5f',
  },
});
