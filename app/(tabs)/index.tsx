import { View, Text, ScrollView, Image, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Search, Bell, MapPin, ChevronRight, Flame, Tag, Star } from 'lucide-react-native';

export default function HomeScreen() {
  const featuredStores = [
    { id: 1, name: 'Iphone', color: 'bg-blue-100' },
    { id: 2, name: 'DELL', color: 'bg-purple-100' },
    { id: 3, name: 'Khan Steel', color: 'bg-orange-100' },
    { id: 4, name: 'Maihan Steel', color: 'bg-green-100' },
  ];

  const hotProducts = [
    { id: 1, name: 'Ferrari Omologata', price: '$2.5M', tag: 'Made in Infinitum' },
    { id: 2, name: 'MacBook Pro M3', price: '$1,999', tag: 'Latest Model' },
    { id: 3, name: 'Steel Rods', price: '$450', tag: 'Industrial Grade' },
  ];

  const categories = [
    { id: 1, name: 'Products', icon: '📦' },
    { id: 2, name: 'Hotel and restaurants', icon: '🏨' },
    { id: 3, name: 'Services', icon: '🔧' },
    { id: 4, name: 'Factories', icon: '🏭' },
    { id: 5, name: 'Wholes', icon: '🚚' },
  ];

  return (
    <SafeAreaProvider className="flex-1 bg-white">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 pt-4 pb-6 bg-gradient-to-b from-blue-600 to-blue-700">
          {/* Top Bar */}
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-2xl font-bold text-white">SAHIB.AF</Text>
              <View className="flex-row items-center mt-1">
                <MapPin size={16} color="#93C5FD" />
                <Text className="text-blue-200 ml-1">Kabul, Afghanistan</Text>
              </View>
            </View>
            <TouchableOpacity className="relative">
              <Bell size={24} color="white" />
              <View className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View className="relative">
            <TextInput
              placeholder="Search all Categories"
              placeholderTextColor="#9CA3AF"
              className="w-full bg-white/10 text-white pl-12 pr-4 py-3 rounded-xl border border-white/20"
            />
            <Search size={20} color="#9CA3AF" className="absolute left-4 top-3.5" />
          </View>
        </View>

        {/* Featured Stores */}
        <View className="px-4 mt-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-xl font-bold text-gray-800">Featured stores</Text>
            <TouchableOpacity className="flex-row items-center">
              <Text className="text-blue-600 mr-1">See All</Text>
              <ChevronRight size={16} color="#2563EB" />
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
            <View className="flex-row space-x-4">
              {featuredStores.map((store) => (
                <TouchableOpacity
                  key={store.id}
                  className={`${store.color} w-32 h-32 rounded-2xl items-center justify-center`}
                >
                  <Text className="font-bold text-gray-800 text-lg">{store.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* HOT & SALE Banner */}
        <View className="px-4 mb-6">
          <View className="flex-row space-x-4">
            <TouchableOpacity className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 p-4 rounded-2xl">
              <View className="flex-row items-center">
                <Flame size={24} color="white" />
                <Text className="text-white font-bold text-lg ml-2">HOT</Text>
              </View>
              <Text className="text-white mt-2">Limited time offers</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 p-4 rounded-2xl">
              <View className="flex-row items-center">
                <Tag size={24} color="white" />
                <Text className="text-white font-bold text-lg ml-2">SALE</Text>
              </View>
              <Text className="text-white mt-2">Up to 50% off</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* You might like this */}
        <View className="px-4 mb-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-xl font-bold text-gray-800">You might like this</Text>
            <TouchableOpacity className="flex-row items-center">
              <Text className="text-blue-600 mr-1">See All</Text>
              <ChevronRight size={16} color="#2563EB" />
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row space-x-4">
              {hotProducts.map((product) => (
                <TouchableOpacity
                  key={product.id}
                  className="w-64 bg-gray-50 rounded-2xl p-4 border border-gray-200"
                >
                  <View className="w-full h-40 bg-blue-100 rounded-xl mb-4" />
                  <Text className="font-bold text-gray-800 text-lg">{product.name}</Text>
                  <Text className="text-blue-600 font-semibold text-xl mt-1">{product.price}</Text>
                  <View className="flex-row items-center justify-between mt-2">
                    <Text className="text-gray-500 text-sm">{product.tag}</Text>
                    <View className="flex-row items-center">
                      <Star size={16} color="#FBBF24" fill="#FBBF24" />
                      <Text className="text-gray-600 ml-1">4.8</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Swipe to categories! */}
        <View className="px-4 mb-6">
          <Text className="text-center text-gray-500 text-sm mb-4">Swipe to categories!</Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row space-x-3">
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  className="bg-white border border-gray-200 rounded-xl p-4 items-center w-28"
                >
                  <Text className="text-3xl mb-2">{category.icon}</Text>
                  <Text className="text-gray-800 font-medium text-center text-sm">
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Today's top offers */}
        <View className="px-4 pb-8">
          <Text className="text-xl font-bold text-gray-800 mb-4">Today's top offers</Text>
          
          <View className="space-y-4">
            {[1, 2, 3].map((item) => (
              <TouchableOpacity
                key={item}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-2xl border border-blue-100"
              >
                <View className="flex-row items-center">
                  <View className="w-16 h-16 bg-blue-200 rounded-xl mr-4" />
                  <View className="flex-1">
                    <Text className="font-bold text-gray-800">Special Offer {item}</Text>
                    <Text className="text-gray-600 mt-1">Limited time discount</Text>
                    <View className="flex-row items-center mt-2">
                      <Text className="text-blue-600 font-bold">Shop Now</Text>
                      <ChevronRight size={16} color="#2563EB" className="ml-1" />
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaProvider>
  );
}