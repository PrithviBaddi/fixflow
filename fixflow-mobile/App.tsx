import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import TenantSubmitScreen from './src/screens/TenantSubmitScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="TenantSubmit" component={TenantSubmitScreen} 
/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
