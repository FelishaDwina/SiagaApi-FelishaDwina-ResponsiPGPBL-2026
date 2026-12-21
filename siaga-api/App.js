
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import Peta from './src/peta';
import { Beranda, Panduan } from './src/info';
import Daftar from './src/daftar';
import { warna } from './src/firebase';

const Tab = createBottomTabNavigator();

// ==================================================
// IKON TAB NAVIGASI
// ==================================================

const ikon = (name) => ({ color, size }) => (
  <MaterialCommunityIcons
    name={name}
    color={color}
    size={size}
  />
);

// ==================================================
// NAVIGASI UTAMA
// ==================================================

function NavigasiUtama() {
  const insets = useSafeAreaInsets();

  return (
    <NavigationContainer>
      <StatusBar style="light" />

      <Tab.Navigator
        initialRouteName="Beranda"
        screenOptions={{
          // HEADER
          headerStyle: {
            backgroundColor: warna.merah,
          },

          headerTintColor: warna.putih,

          headerTitleStyle: {
            fontWeight: '900',
            fontSize: 17,
          },

          headerTitleAlign: 'center',
          headerShadowVisible: false,

          // TAB NAVIGASI BAWAH
          tabBarStyle: {
            backgroundColor: warna.putih,

            // Menyesuaikan tinggi dengan area navigasi Android
            height: 65 + insets.bottom,

            paddingTop: 7,
            paddingBottom: Math.max(insets.bottom, 8),

            paddingHorizontal: 5,

            borderTopWidth: 1,
            borderTopColor: '#ECE7E4',

            elevation: 10,
          },

          tabBarItemStyle: {
            flex: 1,
            justifyContent: 'center',
          },

          tabBarIconStyle: {
            marginBottom: 2,
          },

          // WARNA TAB
          tabBarActiveTintColor: warna.merah,
          tabBarInactiveTintColor: '#99918F',

          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
            marginTop: 2,
          },

          tabBarHideOnKeyboard: true,
        }}
      >
        {/* BERANDA */}
        <Tab.Screen
          name="Beranda"
          component={Beranda}
          options={{
            title: 'SiagaApi',
            tabBarLabel: 'Beranda',
            tabBarIcon: ikon('home-variant'),
          }}
        />

        {/* PETA */}
        <Tab.Screen
          name="Peta"
          component={Peta}
          options={{
            title: 'Peta Lokasi',
            tabBarLabel: 'Peta',
            tabBarIcon: ikon('map-outline'),
          }}
        />

        {/* DAFTAR */}
        <Tab.Screen
          name="Daftar"
          component={Daftar}
          options={{
            title: 'Daftar Lokasi',
            tabBarLabel: 'Daftar',
            tabBarIcon: ikon('format-list-bulleted'),
          }}
        />

        {/* PANDUAN */}
        <Tab.Screen
          name="Panduan"
          component={Panduan}
          options={{
            title: 'Panduan SiagaApi',
            tabBarLabel: 'Panduan',
            tabBarIcon: ikon('book-open-page-variant'),
          }}
        />

      </Tab.Navigator>
    </NavigationContainer>
  );
}

// ==================================================
// KOMPONEN APP
// ==================================================

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigasiUtama />
    </SafeAreaProvider>
  );
}
