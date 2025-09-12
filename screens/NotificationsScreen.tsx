import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const NotificationItem = ({ title, message, time, type }: { title: string, message: string, time: string, type: string }) => (
  <TouchableOpacity style={[styles.notificationCard, { borderLeftColor: type === 'urgent' ? '#FF6B6B' : '#667eea' }]}>
    <View style={styles.notificationHeader}>
      <Text style={styles.notificationTitle}>{title}</Text>
      <Text style={styles.notificationTime}>{time}</Text>
    </View>
    <Text style={styles.notificationMessage}>{message}</Text>
  </TouchableOpacity>
);

const NotificationsScreen = () => (
  <ScrollView style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.title}>Notifications</Text>
      <Text style={styles.subtitle}>Stay updated with latest alerts</Text>
    </View>
    
    <View style={styles.notificationsList}>
      <NotificationItem 
        title="New Assignment"
        message="Math homework has been assigned for tomorrow"
        time="2 mins ago"
        type="normal"
      />
      <NotificationItem 
        title="Grade Updated"
        message="Your Science test grade has been updated"
        time="1 hour ago"
        type="normal"
      />
      <NotificationItem 
        title="Exam Reminder"
        message="English exam is scheduled for tomorrow at 10 AM"
        time="3 hours ago"
        type="urgent"
      />
      <NotificationItem 
        title="Event Announcement"
        message="Science fair registration is now open"
        time="1 day ago"
        type="normal"
      />
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8f9fa' 
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: '#2d3748', 
    marginBottom: 8 
  },
  subtitle: {
    fontSize: 16,
    color: '#718096',
    textAlign: 'center',
  },
  notificationsList: {
    paddingHorizontal: 20,
  },
  notificationCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d3748',
    flex: 1,
  },
  notificationTime: {
    fontSize: 12,
    color: '#a0aec0',
  },
  notificationMessage: {
    fontSize: 14,
    color: '#4a5568',
    lineHeight: 20,
  },
});

export default NotificationsScreen;
