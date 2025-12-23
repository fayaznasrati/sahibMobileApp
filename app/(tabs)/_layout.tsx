import { Tabs } from 'expo-router';
import { View, Text } from 'react-native';

// Import your SVG icons
import HomeIcon from '@/assets/Icons/home.svg';
import HomeActiveIcon from '@/assets/Icons/home_active.svg';
import CategoryIcon from '@/assets/Icons/category.svg';
import FavoritesIcon from '@/assets/Icons/favorites.svg';
import ProfileIcon from '@/assets/Icons/profile.svg';
import MenuIcon from '@/assets/Icons/menu.svg';


export default function TabLayout() {
 
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#A8194A', // Blue-600
        tabBarInactiveTintColor: '#6B7280', // Gray-500
        
        tabBarStyle: {
          backgroundColor: '#363535',
          borderTopWidth: 1,
          height: 58,
          paddingBottom: 8,
          marginBottom: 4,
          paddingTop: 8,
          borderRadius: 40,
          marginHorizontal: 12,
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}>

   {/* Category Tab */}
      <Tabs.Screen
        name="category"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="items-center">

              <CategoryIcon
                width={24}
                height={24}
                color={focused ? '#A8194A' : '#ffff'}
              />
              {focused && (
                <View className="w-1 h-1 bg-[#A8194A] rounded-full mt-1" />
              )}
            </View>
          ),
        }}
      />

      {/* Favorites Tab */}
      <Tabs.Screen
        name="favorites"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="items-center">
              <FavoritesIcon
                width={28}
                height={28}
                color={focused ? '#A8194A' : '#ffff'}
              />
              {focused && (
                <View className="w-1 h-1 bg-[#A8194A] rounded-full mt-1" />
              )}
            </View>
          ),
        }}
      />

     <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="items-center mb-[60px]">
              {focused ? (
               <HomeActiveIcon
                width={70}
                height={70}
                color={focused ? '#A8194A' : '#ffff'}
              />
              ): ( <HomeIcon
                width={70}
                height={70}
                color={focused ? '#A8194A' : '#ffff'}
              />)}
            </View>
          ),
        }}
      />

 {/* Profile Tab */}
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="items-center">
              <ProfileIcon
                width={24}
                height={24}
                color={focused ? '#A8194A' : '#ffff'}
              />
              {focused && (
                <View className="w-1 h-1 bg-[#A8194A] rounded-full mt-1" />
              )}
            </View>
          ),
        }}
      />
    {/* Menu Tab */}
      <Tabs.Screen
        name="menu"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="items-center">
              <MenuIcon
                width={24}
                height={24}
                color={focused ? '#A8194A' : '#ffff'}
              />
              {focused && (
                <View className="w-1 h-1 bg-[#A8194A] rounded-full mt-1" />
              )}
            </View>
          ),
        }}
      />
    </Tabs>
  );
}