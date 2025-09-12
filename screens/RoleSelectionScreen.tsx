import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Dimensions, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const { width } = Dimensions.get('window');

type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  RoleSelection: undefined;
  Home: undefined;
  Notifications: undefined;
  Messages: undefined;
  Calendar: undefined;
  Profile: undefined;
  Settings: undefined;
  AdminPanel: undefined;
};

interface RoleCardProps {
  title: string;
  icon: string;
  description: string;
  color: string;
  onPress: () => void;
}

const RoleCard: React.FC<RoleCardProps> = ({ title, icon, description, color, onPress }) => (
  <TouchableOpacity style={[styles.roleCard, { backgroundColor: color }]} onPress={onPress}>
    <Text style={styles.roleIcon}>{icon}</Text>
    <Text style={styles.roleTitle}>{title}</Text>
    <Text style={styles.roleDescription}>{description}</Text>
  </TouchableOpacity>
);

const RoleSelectionScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleRoleSelection = (role: string) => {
    Alert.alert('Role Selected', `You selected: ${role}`, [
      {
        text: 'Continue',
        onPress: () => {
          if (role === 'Admin') {
            navigation.navigate('AdminPanel');
          } else {
            navigation.navigate('Home');
          }
        }
      }
    ]);
  };

  const roles = [
    {
      title: 'Student',
      icon: '🎓',
      description: 'Access courses, assignments, and track your progress',
      color: '#FF6B6B',
    },
    {
      title: 'Teacher',
      icon: '👨‍🏫',
      description: 'Manage classes, create content, and grade assignments',
      color: '#4ECDC4',
    },
    {
      title: 'Parent',
      icon: '👨‍👩‍👧‍👦',
      description: 'Monitor your child\'s progress and communicate with teachers',
      color: '#45B7D1',
    },
    {
      title: 'Admin',
      icon: '⚡',
      description: 'Manage the entire educational system and users',
      color: '#96CEB4',
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Role</Text>
        <Text style={styles.subtitle}>Select your role to personalize your experience</Text>
      </View>

      <View style={styles.rolesContainer}>
        {roles.map((role, index) => (
          <RoleCard
            key={index}
            title={role.title}
            icon={role.icon}
            description={role.description}
            color={role.color}
            onPress={() => handleRoleSelection(role.title)}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#718096',
    textAlign: 'center',
    fontWeight: '400',
    lineHeight: 24,
  },
  rolesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  roleCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  roleIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  roleTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  roleDescription: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 22,
    fontWeight: '400',
  },
});

export default RoleSelectionScreen;
