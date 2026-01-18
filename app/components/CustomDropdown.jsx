import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, FlatList, Image } from 'react-native';

const CustomDropdown = ({ label, options, onSelect }) => {
  const [visible, setVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState(label);

  const handleSelect = (option) => {
    if (selectedOption === option) {
      setSelectedOption(label);
      onSelect(null);
    } else {
      setSelectedOption(option);
      onSelect(option);
    }
    setVisible(false);
  };
  return (
    <View style={styles.dropdownContainer}>
      <TouchableOpacity onPress={() => setVisible(true)} style={styles.dropdownButton}>
        <Text style={styles.dropdownButtonText}>{selectedOption}</Text>
        <Image source={require('@/assets/icons/down.png')} style={styles.dropdownIcon} />
      </TouchableOpacity>

      <Modal transparent={true} visible={visible} animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setVisible(false)}>
          <View style={styles.dropdownOptionsContainer}>
            <FlatList
              data={options}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleSelect(item)}
                  style={[
                    styles.option,
                    selectedOption === item && styles.selectedOption
                  ]}
                >
                  <Text style={styles.optionText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  dropdownContainer: {
    marginBottom: 20,
  },
  dropdownButton: {
    paddingHorizontal: 25,
    paddingVertical: 12,
    backgroundColor: '#f7f7f7',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dropdownIcon: {
    width: 20,
    height: 20,
    marginLeft: 15,
  },
  dropdownButtonText: {
    fontSize: 16,
    color: '#333',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  dropdownOptionsContainer: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    elevation: 5,
  },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    borderRadius: 4,
    backgroundColor: '#F2F2F2',
    marginVertical: 5,
  },
  selectedOption: {
    backgroundColor: '#a3d977', // Green background for selected option
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

export default CustomDropdown;
