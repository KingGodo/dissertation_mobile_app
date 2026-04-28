// app/(borrower)/support/live-chat.tsx
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { AppText } from '@/components/common/AppText';
import { Colors, Spacing, BorderRadius } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

type Message = { id: string; text: string; sender: 'user' | 'agent'; timestamp: Date };

export default function LiveChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hello! How can I help you today?', sender: 'agent', timestamp: new Date() },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), text: input, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    // Simulate agent reply
    setTimeout(() => {
      const agentReply: Message = { id: (Date.now() + 1).toString(), text: 'Thanks for your message. An agent will respond shortly.', sender: 'agent', timestamp: new Date() };
      setMessages(prev => [...prev, agentReply]);
    }, 1000);
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.chatContainer} showsVerticalScrollIndicator={false}>
          {messages.map(msg => (
            <View key={msg.id} style={[styles.messageBubble, msg.sender === 'user' ? styles.userBubble : styles.agentBubble]}>
              <AppText size="sm" color={msg.sender === 'user' ? Colors.white : Colors.text}>{msg.text}</AppText>
              <AppText size="xs" color={msg.sender === 'user' ? Colors.white + 'cc' : Colors.textMuted} style={styles.time}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </AppText>
            </View>
          ))}
        </ScrollView>
        <View style={styles.inputContainer}>
          <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder="Type a message..." placeholderTextColor={Colors.textMuted} />
          <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
            <Ionicons name="send-outline" size={24} color={Colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  chatContainer: { padding: Spacing.lg, paddingBottom: Spacing.xl },
  messageBubble: { maxWidth: '80%', padding: Spacing.sm, borderRadius: BorderRadius.lg, marginBottom: Spacing.sm },
  userBubble: { alignSelf: 'flex-end', backgroundColor: Colors.primary },
  agentBubble: { alignSelf: 'flex-start', backgroundColor: Colors.border },
  time: { marginTop: 4, textAlign: 'right' },
  inputContainer: { flexDirection: 'row', padding: Spacing.md, borderTopWidth: 1, borderTopColor: Colors.border, backgroundColor: Colors.white },
  input: { flex: 1, borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius.full, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, marginRight: Spacing.md },
  sendButton: { justifyContent: 'center' },
});