import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/users/'; // Django endpoint

const ReviewPage = ({ route, navigation }) => {
  const { formData } = route.params;

  const handleSubmit = async () => {
    try {
      const response = await axios.post(API_URL, formData);
      Alert.alert('Success', 'User data submitted successfully!');
      navigation.navigate('HomePage');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to submit data to Django.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Review Information</Text>

      {Object.entries(formData).map(([key, value]) => (
        <Text key={key} style={styles.info}>
          {key.charAt(0).toUpperCase() + key.slice(1)}: {value}
        </Text>
      ))}

      <TouchableOpacity
        style={[styles.button, styles.backButton]}
        onPress={() => navigation.navigate('RegisterPage', { formData })}
      >
        <Text style={styles.buttonText}>Back to Register Page</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.submitButton]}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>Submit to Django</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  info: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  button: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
  },
  backButton: {
    backgroundColor: '#6c757d',
  },
  submitButton: {
    backgroundColor: '#28a745',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default ReviewPage;
