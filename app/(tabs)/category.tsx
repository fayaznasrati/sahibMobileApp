import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CategoryScreen() {
  const categories = [
    { id: 1, name: 'Electronics', color: 'bg-blue-100', textColor: 'text-blue-800' },
    { id: 2, name: 'Fashion', color: 'bg-pink-100', textColor: 'text-pink-800' },
    { id: 3, name: 'Home & Garden', color: 'bg-green-100', textColor: 'text-green-800' },
    { id: 4, name: 'Automotive', color: 'bg-orange-100', textColor: 'text-orange-800' },
    { id: 5, name: 'Sports', color: 'bg-purple-100', textColor: 'text-purple-800' },
    { id: 6, name: 'Beauty', color: 'bg-red-100', textColor: 'text-red-800' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 p-4">
        <Text className="text-2xl font-bold text-gray-800 mb-6">Categories</Text>
        
        <View className="grid grid-cols-2 gap-4">
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              className={`${category.color} p-6 rounded-xl items-center justify-center aspect-square`}
            >
              <Text className={`${category.textColor} font-bold text-lg text-center`}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}