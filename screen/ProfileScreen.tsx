import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function ProfileScreen() {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('color');
  const [choice, setChoice] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Screen 👤</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Choose category:</Text>
      <Picker
        selectedValue={category}
        onValueChange={(value) => setCategory(value)}
        style={styles.picker}
      >
        <Picker.Item label="Favorite Color" value="color" />
        <Picker.Item label="Favorite Animal" value="animal" />
      </Picker>

      {category === 'color' ? (
        <Picker
          selectedValue={choice}
          onValueChange={(value) => setChoice(value)}
          style={styles.picker}
        >
          <Picker.Item label="Red" value="Red" />
          <Picker.Item label="Blue" value="Blue" />
          <Picker.Item label="Green" value="Green" />
        </Picker>
      ) : (
        <Picker
          selectedValue={choice}
          onValueChange={(value) => setChoice(value)}
          style={styles.picker}
        >
          <Picker.Item label="Dog" value="Dog" />
          <Picker.Item label="Cat" value="Cat" />
          <Picker.Item label="Bird" value="Bird" />
        </Picker>
      )}

      <Button
        title="Show Message"
        onPress={() => setSubmitted(true)}
        disabled={!name || !choice}
      />

      {submitted && (
        <Text style={styles.message}>
          Hello, {name}! Your favorite {category} is {choice}.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF8F0',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
  },
  picker: {
    width: 200,
    marginBottom: 15,
  },
  label: {
    marginTop: 10,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  message: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
});