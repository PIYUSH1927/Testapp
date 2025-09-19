import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER_TOKEN: 'userToken',
  USER_DATA: 'userData',
  IS_LOGGED_IN: 'isLoggedIn',
  USERS: 'users',
};

class AsyncStorageService {
  static async setItem(key, value) {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
      return true;
    } catch (error) {
      console.error('Error storing data:', error);
      return false;
    }
  }

  static async getItem(key) {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Error retrieving data:', error);
      return null;
    }
  }

  static async removeItem(key) {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing data:', error);
      return false;
    }
  }

  static async clearAll() {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }

  static async saveUser(userData) {
    const users = await this.getItem(STORAGE_KEYS.USERS) || [];
    const existingUserIndex = users.findIndex(user => user.email === userData.email);
    
    if (existingUserIndex >= 0) {
      users[existingUserIndex] = userData;
    } else {
      users.push(userData);
    }
    
    return await this.setItem(STORAGE_KEYS.USERS, users);
  }

  static async getUser(email) {
    const users = await this.getItem(STORAGE_KEYS.USERS) || [];
    return users.find(user => user.email === email);
  }

  static async setLoginSession(userData) {
    await this.setItem(STORAGE_KEYS.IS_LOGGED_IN, true);
    await this.setItem(STORAGE_KEYS.USER_DATA, userData);
    await this.setItem(STORAGE_KEYS.USER_TOKEN, 'token-' + Date.now());
  }

  static async clearLoginSession() {
    await this.removeItem(STORAGE_KEYS.IS_LOGGED_IN);
    await this.removeItem(STORAGE_KEYS.USER_DATA);
    await this.removeItem(STORAGE_KEYS.USER_TOKEN);
  }

  static async isLoggedIn() {
    return await this.getItem(STORAGE_KEYS.IS_LOGGED_IN) || false;
  }

  static async getCurrentUser() {
    return await this.getItem(STORAGE_KEYS.USER_DATA);
  }
}

export default AsyncStorageService;
export { STORAGE_KEYS };