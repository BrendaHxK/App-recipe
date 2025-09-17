import { FlatList, StyleSheet, Text, View } from 'react-native';

interface ListProps {
  items: { id: string; title: string }[];
}

const List = ({ items }: ListProps) => {
  return (
    <FlatList
      data={items}
      renderItem={({ item }) => (
        <View style={styles.itemContainer}>
          <Text style={styles.itemText}>{item.title}</Text>
        </View>
      )}
      keyExtractor={(item) => item.id}
      scrollEnabled={false}
    />
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    marginVertical: 5,
    marginLeft: 20,
  },
  itemText: {
    fontSize: 18,
    paddingBottom: 5,
  },
});

export default List;
