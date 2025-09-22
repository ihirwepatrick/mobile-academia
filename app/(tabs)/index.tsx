import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const menuItems = [
  {
    name: 'Margherita Pizza',
    description: 'San Marzano tomatoes, fresh mozzarella, basil',
    price: 14.0,
    image: { uri: 'https://images.unsplash.com/photo-1548365328-9f547fb0953d?w=800&q=80' },
  },
  {
    name: 'Spaghetti Bolognese',
    description: 'Slow-cooked beef ragù, parmesan',
    price: 16.0,
    image: { uri: 'https://images.unsplash.com/photo-1603133872878-684f208fb86a?w=800&q=80' },
  },
  {
    name: 'Caprese Salad',
    description: 'Heirloom tomato, buffalo mozzarella, basil, balsamic',
    price: 8.0,
    image: { uri: 'https://images.unsplash.com/photo-1566843972141-bc31c88c8904?w=800&q=80' },
  },
  {
    name: 'Tiramisu',
    description: 'Espresso-soaked ladyfingers, mascarpone, cocoa',
    price: 7.5,
    image: { uri: 'https://images.unsplash.com/photo-1612198182425-9c4a2c7356a3?w=800&q=80' },
  },
  {
    name: 'Tiramisu',
    description: 'Espresso-soaked ladyfingers, mascarpone, cocoa',
    price: 7.5,
    image: { uri: 'https://images.unsplash.com/photo-1612198182425-9c4a2c7356a3?w=800&q=80' },
  },
  {
    name: 'Tiramisu',
    description: 'Espresso-soaked ladyfingers, mascarpone, cocoa',
    price: 7.5,
    image: { uri: 'https://images.unsplash.com/photo-1612198182425-9c4a2c7356a3?w=800&q=80' },
  },
  {
    name: 'Tiramisu',
    description: 'Espresso-soaked ladyfingers, mascarpone, cocoa',
    price: 7.5,
    image: { uri: 'https://images.unsplash.com/photo-1612198182425-9c4a2c7356a3?w=800&q=80' },
  },
];

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Resto App With Scroll View</ThemedText>
      </ThemedView>

      <ThemedView style={{ marginTop: 16 }}>
        <ThemedText type="subtitle">Menu</ThemedText>
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          {menuItems.map((item, index) => (
            <View key={`${item.name}-${index}`} style={styles.menuItem}>
              <Image source={item.image} style={styles.menuItemImage} contentFit="cover" />
              <View style={styles.menuItemBody}>
                <View style={styles.menuItemHeader}>
                  <Text style={styles.menuItemName}>{item.name}</Text>
                  <Text style={styles.menuItemPrice}>${item.price.toFixed(2)}</Text>
                </View>
                <Text style={styles.menuItemDescription}>{item.description}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  scrollContainer: {
    maxHeight: 520,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginTop: 10,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    padding: 12,
    gap: 10,
  },
  menuItem: {
    flexDirection: 'row',
    backgroundColor: '#f9f6f1',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
    gap: 10,
  },
  menuItemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  menuItemBody: {
    flex: 1,
  },
  menuItemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: '600',
  },
  menuItemPrice: {
    fontSize: 16,
    fontWeight: '600',
  },
  menuItemDescription: {
    color: '#5f5f5f',
  },
});
