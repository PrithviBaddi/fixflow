import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { api } from '../services/api';

export default function TenantSubmitScreen() {
  const [unitNumber, setUnitNumber] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const submitTicket = async () => {
    if (!unitNumber || !title || !description) {
      Alert.alert('Missing Info', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await api.createTicket({
        orgId: 'demo-org',
        propertyId: 'demo-property',
        unitNumber,
        title,
        description,
      });

      Alert.alert('Success!', `Request #${response.ticketNumber} 
submitted!`, [
        { text: 'OK', onPress: () => { setUnitNumber(''); setTitle(''); 
setDescription(''); } },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to submit request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Submit Maintenance Request</Text>
        <Text style={styles.headerSubtitle}>We'll get this fixed 
ASAP</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Unit Number *</Text>
        <TextInput
          style={styles.input}
          value={unitNumber}
          onChangeText={setUnitNumber}
          placeholder="e.g., 101"
        />

        <Text style={styles.label}>Issue Title *</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="e.g., Leaking faucet"
        />

        <Text style={styles.label}>Description *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          placeholder="Describe the issue..."
          multiline
          numberOfLines={4}
        />

        <TouchableOpacity
          style={[styles.submitButton, loading && { opacity: 0.6 }]}
          onPress={submitTicket}
          disabled={loading}
        >
          <Text style={styles.submitButtonText}>
            {loading ? 'Submitting...' : 'Submit Request'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { backgroundColor: '#14b8a6', padding: 24, paddingTop: 60 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', 
marginBottom: 8 },
  headerSubtitle: { fontSize: 14, color: '#fff', opacity: 0.9 },
  form: { padding: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 
8, marginTop: 12 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  submitButton: {
    backgroundColor: '#14b8a6',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
