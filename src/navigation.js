import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Pressable, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import ProductDetailsScreen from "./screens/ProductDetailsScreen";
import ProductScreen from "./screens/ProductScreen";
import ShoppingCart from "./screens/ShoppingCart";
import { useCart } from "./context/CartContext";

const Stack = createNativeStackNavigator();

const CartHeaderButton = ({ navigation }) => {
  const { count } = useCart();
  return (
    <Pressable
      onPress={() => navigation.navigate("Cart")}
      style={{ flexDirection: "row", alignItems: "center" }}
    >
      <FontAwesome5 name="shopping-cart" size={18} color="gray" />
      <Text style={{ marginLeft: 5, fontWeight: "500" }}>{count}</Text>
    </Pressable>
  );
};

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Products"
          component={ProductScreen}
          options={({ navigation }) => ({
            headerRight: () => <CartHeaderButton navigation={navigation} />,
          })}
        />
        <Stack.Screen
          name="Product Detail"
          component={ProductDetailsScreen}
          options={({ navigation }) => ({
            presentation: "fullScreenModal",
            title: "Détails",
            headerLeft: () => (
              <Pressable onPress={() => navigation.goBack()}>
                <FontAwesome5 name="times" size={20} color="black" />
              </Pressable>
            ),
          })}
        />
        <Stack.Screen name="Cart" component={ShoppingCart} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;