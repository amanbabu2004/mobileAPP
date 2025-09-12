import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AdminPanelScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Admin Panel</Text>
    {/* Admin features go here */}
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2196F3', marginBottom: 20 },
});

export default AdminPanelScreen;
