import { FlatList, View, StyleSheet, Text, Pressable, Alert } from 'react-native';
import CartListItem from '../components/CartListItem';
import { useCart } from '../context/CartContext';

const ShoppingCartTotals = () => {
  const { subtotal, delivery, total } = useCart();
  return (
    <View style={styles.totalsContainer}>
      <View style={styles.row}>
        <Text style={styles.text}>Subtotal</Text>
        <Text style={styles.text}>{subtotal.toFixed(2)} US$</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.text}>Delivery</Text>
        <Text style={styles.text}>{delivery.toFixed(2)} US$</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.textBold}>Total</Text>
        <Text style={styles.textBold}>{total.toFixed(2)} US$</Text>
      </View>
    </View>
  );
};

const ShoppingCart = ({ navigation }) => {
  const { items, clearCart, total } = useCart();

  const handleCheckout = () => {
    Alert.alert('Commande validée', `Total payé : ${total.toFixed(2)} US$`, [
      {
        text: 'OK',
        onPress: () => {
          clearCart();
          navigation.navigate('Products');
        },
      },
    ]);
  };

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Votre panier est vide</Text>
        <Pressable onPress={() => navigation.navigate('Products')}>
          <Text style={styles.link}>Voir les produits</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <>
      <FlatList
        data={items}
        keyExtractor={(item) => `${item.product.id}-${item.size}`}
        renderItem={({ item }) => <CartListItem cartItem={item} />}
        ListFooterComponent={ShoppingCartTotals}
        contentContainerStyle={{ paddingBottom: 120 }}
      />
      <Pressable style={styles.button} onPress={handleCheckout}>
        <Text style={styles.buttonText}>Checkout</Text>
      </Pressable>
    </>
  );
};

const styles = StyleSheet.create({
  totalsContainer: {
    margin: 20,
    paddingTop: 10,
    borderColor: 'gainsboro',
    borderTopWidth: 1,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 2 },
  text: { fontSize: 16, color: 'gray' },
  textBold: { fontSize: 16, color: 'gray', fontWeight: '500' },
  button: {
    position: 'absolute',
    backgroundColor: 'black',
    bottom: 30,
    width: '90%',
    alignSelf: 'center',
    padding: 20,
    borderRadius: 100,
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontWeight: '500', fontSize: 16 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 18, color: 'gray', marginBottom: 10 },
  link: { fontSize: 16, fontWeight: '500', textDecorationLine: 'underline' },
});

export default ShoppingCart;