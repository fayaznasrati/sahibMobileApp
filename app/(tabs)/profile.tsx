import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Settings, Package, CreditCard, HelpCircle, LogOut } from 'lucide-react-native';

export default function ProfileScreen() {
  const menuItems = [
    { icon: User, label: 'Personal Info', color: 'text-blue-500' },
    { icon: Package, label: 'My Orders', color: 'text-green-500' },
    { icon: CreditCard, label: 'Payment Methods', color: 'text-purple-500' },
    { icon: Settings, label: 'Settings', color: 'text-gray-500' },
    { icon: HelpCircle, label: 'Help & Support', color: 'text-orange-500' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        {/* Profile Header */}
        <View className="bg-blue-600 p-6">
          <View className="items-center">
            <View className="w-24 h-24 bg-white rounded-full items-center justify-center mb-4">
              <Text className="text-3xl font-bold text-blue-600">SA</Text>
            </View>
            <Text className="text-white text-2xl font-bold">SAHIB.AF</Text>
            <Text className="text-blue-100 mt-1">Premium Member</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View className="p-4 space-y-2">
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              className="flex-row items-center p-4 bg-gray-50 rounded-lg"
            >
              <item.icon size={24} className={item.color} />
              <Text className="ml-4 text-gray-800 font-medium flex-1">{item.label}</Text>
              <Text className="text-gray-400">›</Text>
            </TouchableOpacity>
          ))}

          {/* Logout Button */}
          <TouchableOpacity className="flex-row items-center p-4 bg-red-50 rounded-lg mt-6">
            <LogOut size={24} className="text-red-500" />
            <Text className="ml-4 text-red-600 font-medium flex-1">Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}