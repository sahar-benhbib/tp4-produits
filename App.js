import { CartProvider } from "./src/context/CartContext";
import Navigation from "./src/navigation";

const App = () => {
  return (
    <CartProvider>
      <Navigation />
    </CartProvider>
  );
};

export default App;