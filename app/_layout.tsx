import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';
import { CartProvider } from '../context/CartContext';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <CartProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="index" options={{ title: 'Food Delivery' }} />
          <Stack.Screen name="cart" options={{ title: 'Your Cart' }} />
        </Stack>
      </ThemeProvider>
    </CartProvider>
  );
}
