import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  useWindowDimensions,
  ScrollView,
  Pressable,
} from "react-native";
import { useCart } from "../context/CartContext";

const SIZES = [40, 41, 42, 43, 44, 45];

const ProductDetailsScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const { width } = useWindowDimensions();
  const { addToCart } = useCart();
  const [size, setSize] = useState(42);

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const handleAddToCart = () => {
    addToCart(product, size);
    navigation.navigate("Cart");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <FlatList
          data={images}
          keyExtractor={(item, index) => String(index)}
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={{ width, aspectRatio: 1 }} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
        />

        <View style={{ padding: 20 }}>
          <Text style={styles.title}>{product.name}</Text>
          <Text style={styles.price}>${product.price}</Text>

          <Text style={styles.label}>Taille</Text>
          <View style={styles.sizes}>
            {SIZES.map((s) => (
              <Pressable
                key={s}
                onPress={() => setSize(s)}
                style={[styles.sizeChip, size === s && styles.sizeChipActive]}
              >
                <Text
                  style={[styles.sizeText, size === s && styles.sizeTextActive]}
                >
                  {s}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      <Pressable style={styles.button} onPress={handleAddToCart}>
        <Text style={styles.buttonText}>Add to cart</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 34, fontWeight: "bold", marginVertical: 10 },
  price: { fontWeight: "500", fontSize: 16, letterSpacing: 1.5 },
  label: { marginTop: 20, fontSize: 16, fontWeight: "500" },
  sizes: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  sizeChip: {
    borderWidth: 1,
    borderColor: "gainsboro",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  sizeChipActive: { backgroundColor: "black", borderColor: "black" },
  sizeText: { fontSize: 16, color: "gray" },
  sizeTextActive: { color: "white" },
  description: {
    marginVertical: 10,
    fontSize: 16,
    lineHeight: 26,
    fontWeight: "300",
  },
  button: {
    position: "absolute",
    backgroundColor: "black",
    bottom: 30,
    width: "90%",
    alignSelf: "center",
    padding: 20,
    borderRadius: 100,
    alignItems: "center",
  },
  buttonText: { color: "white", fontWeight: "500", fontSize: 16 },
});

export default ProductDetailsScreen;