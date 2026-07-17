import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

export default function RootLayout() {
  const fruits = [
    { id: '1', name: 'Apple' },
    { id: '2', name: 'Banana' },
    { id: '3', name: 'Orange' },
    { id: '4', name: 'Apple' },
    { id: '5', name: 'Banana' },
    { id: '6', name: 'Orange' },
    { id: '7', name: 'Apple' },
    { id: '8', name: 'Banana' },
    { id: '9', name: 'Orange' },
    { id: '10', name: 'Apple' },
    { id: '11', name: 'Banana' },
    { id: '12', name: 'Orange' },
  ];

  return <SafeAreaView className="bg-white p-4" >
    <View style={{ padding: 16 }}>
      <Text>Pratysuh Mohanty</Text>
      <TextInput placeholder="Search City"
        style={{
          borderWidth: 1,
          borderColor: '#ddd',
          borderRadius: 8,
          padding: 10,
          marginTop: 12
        }} />
      <TouchableOpacity
        onPress={() => alert("Searching !")}
        style={{
          backgroundColor: '#437eff',
          padding: 12,
          borderRadius: 8,
          marginTop: 12,
          alignItems: "center"
        }}>
        <Text style={{ color: '#ffff', fontWeight: 'bold' }}>Search</Text>
      </TouchableOpacity>
      <FlatList
        data={fruits}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 30,
              backgroundColor: '#54d7ff',
              marginBottom: 10,
            }}
          >
            <Text>{item.name}</Text>
          </View>
        )}
      />
    </View>
  </SafeAreaView>


}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
});




