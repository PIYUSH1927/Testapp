import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

const SupportScreen = () => {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!message.trim()) {
      Alert.alert('Error', 'Please enter a message');
      return;
    }

    setLoading(true);
    try {
      // Simulate sending message
      await new Promise(resolve => setTimeout(resolve, 1500));
      Alert.alert('Success', 'Your message has been sent. We will get back to you soon.');
      setMessage('');
    } catch (error) {
      Alert.alert('Error', 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCall = () => {
    const phoneNumber = 'tel:+1234567890';
    Linking.openURL(phoneNumber).catch(() => {
      Alert.alert('Error', 'Unable to make phone call');
    });
  };

  const handleEmail = () => {
    const email = 'mailto:support@myapp.com';
    Linking.openURL(email).catch(() => {
      Alert.alert('Error', 'Unable to open email client');
    });
  };

  const FAQItem = ({question, answer}) => {
    const [expanded, setExpanded] = useState(false);

    return (
      <TouchableOpacity 
        style={styles.faqItem} 
        onPress={() => setExpanded(!expanded)}
      >
        <View style={styles.faqHeader}>
          <Text style={styles.faqQuestion}>{question}</Text>
          <Text style={styles.faqToggle}>{expanded ? '−' : '+'}</Text>
        </View>
        {expanded && (
          <Text style={styles.faqAnswer}>{answer}</Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <View style={styles.contactOptions}>
            <TouchableOpacity style={styles.contactButton} onPress={handleCall}>
              <Text style={styles.contactIcon}>📞</Text>
              <Text style={styles.contactText}>Call Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactButton} onPress={handleEmail}>
              <Text style={styles.contactIcon}>✉</Text>
              <Text style={styles.contactText}>Email Support</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.messageSection}>
          <Text style={styles.sectionTitle}>Send us a Message</Text>
          <CustomInput
            value={message}
            onChangeText={setMessage}
            placeholder="Describe your issue or question..."
            style={styles.messageInput}
          />
          <CustomButton
            title="Send Message"
            onPress={handleSendMessage}
            loading={loading}
            style={styles.sendButton}
          />
        </View>

        <View style={styles.faqSection}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          
          <FAQItem
            question="How do I reset my password?"
            answer="Go to Settings > Change Password to update your password. You can also use the forgot password option on the login screen."
          />
          
          <FAQItem
            question="How do I update my profile information?"
            answer="Navigate to Settings > Edit Profile to update your personal information including name and email address."
          />
          
          <FAQItem
            question="Is my data secure?"
            answer="Yes, we use industry-standard encryption to protect your data. All information is stored securely and we never share your personal data with third parties."
          />
          
          <FAQItem
            question="How do I delete my account?"
            answer="To delete your account, please contact our support team directly. We will process your request within 24 hours."
          />
          
          <FAQItem
            question="Can I use the app offline?"
            answer="Some features are available offline, but you'll need an internet connection for syncing data and accessing real-time features."
          />
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Support Information</Text>
          <Text style={styles.infoText}>Support Hours: Monday - Friday, 9 AM - 6 PM</Text>
          <Text style={styles.infoText}>Response Time: Within 24 hours</Text>
          <Text style={styles.infoText}>Email: support@myapp.com</Text>
          <Text style={styles.infoText}>Phone: +1 (234) 567-8900</Text>
        </View>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 15,
  },
  contactSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 20,
  },
  contactOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  contactButton: {
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 10,
  },
  contactIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '600',
  },
  messageSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 20,
  },
  messageInput: {
    height: 120,
  },
  sendButton: {
    marginTop: 15,
  },
  faqSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 20,
  },
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
    paddingVertical: 15,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestion: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '600',
    flex: 1,
  },
  faqToggle: {
    fontSize: 20,
    color: '#808080',
    fontWeight: 'bold',
  },
  faqAnswer: {
    fontSize: 14,
    color: '#808080',
    marginTop: 10,
    lineHeight: 20,
  },
  infoSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  infoText: {
    fontSize: 14,
    color: '#808080',
    marginBottom: 8,
  },
});

export default SupportScreen;