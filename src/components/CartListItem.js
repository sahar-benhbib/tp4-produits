import { View, Text, StyleSheet, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';

const CartListItem = ({ cartItem }) => {
  const { increaseQuantity, decreaseQuantity } = useCart();
  const { product, size, quantity } = cartItem;

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.contentContainer}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.size}>Size {size}</Text>
        <View style={styles.footer}>
          <Feather
            onPress={() => decreaseQuantity(product.id, size)}
            name="minus-circle"
            size={24}
            color="gray"
          />
          <Text style={styles.quantity}>{quantity}</Text>
          <Feather
            onPress={() => increaseQuantity(product.id, size)}
            name="plus-circle"
            size={24}
            color="gray"
          />
          <Text style={styles.itemTotal}>${product.price * quantity}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 10, paddingHorizontal: 20, flexDirection: 'row' },
  contentContainer: { flex: 1, marginLeft: 10 },
  image: { width: '40%', aspectRatio: 1 },
  name: { fontWeight: '500', fontSize: 18 },
  size: { fontSize: 16, color: 'gray' },
  quantity: { marginHorizontal: 10, fontWeight: 'bold', color: 'gray' },
  footer: { marginTop: 'auto', flexDirection: 'row', alignItems: 'center' },
  itemTotal: { fontSize: 16, marginLeft: 'auto', fontWeight: '500' },
});

export default CartListItem;