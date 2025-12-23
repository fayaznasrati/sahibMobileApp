import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Store, Utensils, Wrench, Factory, Truck, type LucideIcon } from 'lucide-react-native';

export default function MenuScreen() {
  const menuSections: { title: string; items: { icon?: LucideIcon; label: string; count?: number }[] }[] = [
    {
      title: 'Business Types',
      items: [
        { icon: Store, label: 'Products', count: 120 },
        { icon: Utensils, label: 'Hotels & Restaurants', count: 45 },
        { icon: Wrench, label: 'Services', count: 89 },
        { icon: Factory, label: 'Factories', count: 32 },
        { icon: Truck, label: 'Wholesalers', count: 67 },
      ],
    },
    {
      title: 'Quick Links',
      items: [
        { label: 'Today\'s Top Offers' },
        { label: 'Hot Deals' },
        { label: 'Featured Stores' },
        { label: 'New Arrivals' },
      ],
    },
  ];

  return (
    <SafeAreaProvider className="flex-1 bg-white">
      <ScrollView className="flex-1 p-4">
        <Text className="text-2xl font-bold text-gray-800 mb-6">Menu</Text>

        {menuSections.map((section, sectionIndex) => (
          <View key={sectionIndex} className="mb-8">
            <Text className="text-lg font-semibold text-gray-700 mb-4">
              {section.title}
            </Text>
            
            <View className="space-y-3">
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  className="flex-row items-center justify-between p-4 bg-gray-50 rounded-xl"
                >
                  <View className="flex-row items-center">
                    {item.icon && (
                      <item.icon size={20} className="text-blue-500 mr-3" />
                    )}
                    <Text className="text-gray-800 font-medium">{item.label}</Text>
                  </View>
                  
                  {item.count && (
                    <View className="bg-blue-100 px-3 py-1 rounded-full">
                      <Text className="text-blue-600 text-sm font-medium">
                        {item.count}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaProvider>
  );
}