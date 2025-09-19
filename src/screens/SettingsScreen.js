import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import AsyncStorageService from '../services/AsyncStorageService';

const SettingsScreen = ({navigation}) => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const user = await AsyncStorageService.getCurrentUser();
      if (user) {
        setUserData(user);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorageService.clearLoginSession();
            navigation.reset({
              index: 0,
              routes: [{name: 'Auth'}],
            });
          },
        },
      ]
    );
  };

  const SettingItem = ({title, subtitle, onPress, showArrow = true}) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      {showArrow && <Text style={styles.arrow}></Text>}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileSection}>
          <Text style={styles.profileTitle}>Profile</Text>
          <Text style={styles.profileName}>{userData?.name || 'User'}</Text>
          <Text style={styles.profileEmail}>{userData?.email || 'email@example.com'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <SettingItem
            title="Edit Profile"
            subtitle="Update your personal information"
            onPress={() => Alert.alert('Info', 'Edit Profile feature coming soon')}
          />
          <SettingItem
            title="Change Password"
            subtitle="Update your password"
            onPress={() => Alert.alert('Info', 'Change Password feature coming soon')}
          />
          <SettingItem
            title="Privacy Settings"
            subtitle="Manage your privacy preferences"
            onPress={() => Alert.alert('Info', 'Privacy Settings feature coming soon')}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Settings</Text>
          <SettingItem
            title="Notifications"
            subtitle="Manage notification preferences"
            onPress={() => Alert.alert('Info', 'Notifications settings coming soon')}
          />
          <SettingItem
            title="Language"
            subtitle="English"
            onPress={() => Alert.alert('Info', 'Language settings coming soon')}
          />
          <SettingItem
            title="Theme"
            subtitle="Light theme"
            onPress={() => Alert.alert('Info', 'Theme settings coming soon')}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Info</Text>
          <SettingItem
            title="Version"
            subtitle="1.0.0"
            showArrow={false}
          />
          <SettingItem
            title="Terms of Service"
            onPress={() => Alert.alert('Info', 'Terms of Service coming soon')}
          />
          <SettingItem
            title="Privacy Policy"
            onPress={() => Alert.alert('Info', 'Privacy Policy coming soon')}
          />
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>↗ Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  profileSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  profileTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 10,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 16,
    color: '#808080',
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    padding: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    color: '#000000',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#808080',
  },
  arrow: {
    fontSize: 16,
    color: '#808080',
  },
  logoutButton: {
    backgroundColor: '#000000',
    marginHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SettingsScreen;