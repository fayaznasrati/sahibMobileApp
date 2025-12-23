import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, Star } from 'lucide-react-native';

export default function FavoritesScreen() {
  const favorites = [
    { id: 1, name: 'iPhone 15 Pro', price: '$999', rating: 4.8 },
    { id: 2, name: 'Dell XPS 13', price: '$1,299', rating: 4.5 },
    { id: 3, name: 'Steel Beam', price: '$450', rating: 4.2 },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 p-4">
        <Text className="text-2xl font-bold text-gray-800 mb-6">Favorites</Text>
        
        <View className="space-y-4">
          {favorites.map((item) => (
            <TouchableOpacity
              key={item.id}
              className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex-row items-center"
            >
              <View className="w-16 h-16 bg-blue-100 rounded-lg mr-4" />
              <View className="flex-1">
                <Text className="font-bold text-gray-800">{item.name}</Text>
                <Text className="text-blue-600 font-semibold mt-1">{item.price}</Text>
                <View className="flex-row items-center mt-1">
                  <Star size={16} color="#FBBF24" fill="#FBBF24" />
                  <Text className="text-gray-600 ml-1">{item.rating}</Text>
                </View>
              </View>
              <TouchableOpacity className="p-2">
                <Heart size={24} color="#EF4444" fill="#EF4444" />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}