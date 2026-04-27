import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

export default function ParentLockModal({
  visible,
  onClose,
  onSuccess,
}) {
  const [answer, setAnswer] = useState('');
  const [question, setQuestion] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState(0);

  /* 🔥 Generate Random + / - Question */
  const generateQuestion = () => {
    const num1 = Math.floor(Math.random() * 20) + 1; // 1-20
    const num2 = Math.floor(Math.random() * 20) + 1;
    const operator = Math.random() > 0.5 ? '+' : '-';

    if (operator === '+') {
      setQuestion(`${num1} + ${num2} = ?`);
      setCorrectAnswer(num1 + num2);
    } else {
      const bigger = Math.max(num1, num2);
      const smaller = Math.min(num1, num2);
      setQuestion(`${bigger} - ${smaller} = ?`);
      setCorrectAnswer(bigger - smaller);
    }
  };

  /* 🔁 New Question when modal opens */
  useEffect(() => {
    if (visible) {
      generateQuestion();
      setAnswer('');
    }
  }, [visible]);

  const handleCheck = () => {
    if (parseInt(answer) === correctAnswer) {
      setAnswer('');
      // First call onSuccess, then close the modal
      if (onSuccess) {
        onSuccess();
      }
      // Don't call onClose here - let onSuccess handle it
      // The parent component will close the modal after onSuccess
    } else {
      Alert.alert('Falsche Antwort!', 'Bitte versuche es erneut.');
      generateQuestion();
      setAnswer('');
    }
  };

  const handleClose = () => {
    setAnswer('');
    if (onClose) {
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>

          {/* HEADER */}
          <LinearGradient
            colors={['#8E2DE2', '#FF6A88']}
            style={styles.header}
          >
            <View style={{justifyContent:'center',alignItems:'center',gap:8,marginVertical:20}}>
            <View style={styles.iconCircle}>
              <Icon name="person" size={28} color="#7C3AED" />
            </View>

            <Text style={styles.title}>Elternbereich</Text>
            <Text style={styles.subtitle}>
              Bitte löse diese Aufgabe
            </Text>
            </View>
          </LinearGradient>

          {/* QUESTION BOX */}
          <View style={styles.questionBox}>
            <Text style={styles.questionTitle}>
              Was ist die Lösung?
            </Text>

            <Text style={styles.mathText}>
              {question}
            </Text>

            <TextInput
              value={answer}
              onChangeText={setAnswer}
              keyboardType="numeric"
              placeholder="?"
              placeholderTextColor="#999"
              style={styles.input}
              maxLength={4}
            />
          </View>

          {/* BUTTONS */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={handleClose}
            >
              <Text style={styles.cancelText}>
                ✕ Abbrechen
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.checkBtn}
              onPress={handleCheck}
            >
              <Icon name="checkmark" size={18} color="#fff" />
              <Text style={styles.checkText}>
                Prüfen
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    borderRadius: 28,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 10,
  },
  header: {
    alignItems: 'center',
    // paddingVertical: 28,
  },
  iconCircle: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 60,
    
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  subtitle: {
    fontSize: 13,
    color: '#fff',
    opacity: 0.9,
    marginTop: 4,
  },
  questionBox: {
    margin: 20,
    padding: 20,
    borderRadius: 18,
    backgroundColor: '#FDE68A',
    borderWidth: 2,
    borderColor: '#F59E0B',
    alignItems: 'center',
  },
  questionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#374151',
  },
  mathText: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 14,
    color: '#111827',
  },
  input: {
    width: '100%',
    borderWidth: 2,
    borderColor: '#C4B5FD',
    borderRadius: 16,
    paddingVertical: 12,
    textAlign: 'center',
    fontSize: 20,
    backgroundColor: '#fff',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  cancelText: {
    fontWeight: '600',
    color: '#374151',
  },
  checkBtn: {
    flex: 1,
    backgroundColor: '#22C55E',
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  checkText: {
    fontWeight: '700',
    color: '#fff',
  },
});