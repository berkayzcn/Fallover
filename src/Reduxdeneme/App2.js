import React, { useState } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { View, Text, TouchableOpacity, Button } from 'react-native';
import store from './store';
import { setSelectedItem } from './actions';

const SelectableItem = ({ item, onSelect }) => {
  return (
    <TouchableOpacity
      onPress={() => onSelect(item)}
      style={{
        padding: 10,
        backgroundColor: 'gray',
        marginBottom: 20,
      }}
    >
      <Text style={{ color: 'white' }}>{item}</Text>
    </TouchableOpacity>
  );
};

const App = () => {
  const [localSelectedItem, setLocalSelectedItem] = useState(null);
  const dispatch = useDispatch();
  const selectedItem = useSelector(state => state.selectedItem);

  const handleSelect = (item) => {
    setLocalSelectedItem(item);
  };

  const handleSubmit = () => {
    dispatch(setSelectedItem(localSelectedItem));
  };

  return (
    <View style={{ padding: 20 }}>
      <SelectableItem item="Item 1" onSelect={handleSelect} />
      <SelectableItem item="Item 2" onSelect={handleSelect} />
      <SelectableItem item="Item 3" onSelect={handleSelect} />

      <Button
        title="Gönder"
        onPress={handleSubmit}
        disabled={!localSelectedItem}
      />

      {selectedItem && (
        <View style={{ marginTop: 20 }}>
          <Text>Seçilen Öğe: {selectedItem}</Text>
        </View>
      )}
    </View>
  );
};

const RootApp = () => (
  <Provider store={store}>
    <App />
  </Provider>
);

export default RootApp;
