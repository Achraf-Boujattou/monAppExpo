import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Animated,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Priority = 'low' | 'medium' | 'high';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
}

const priorityColors: Record<Priority, string> = {
  low: '#22c55e',
  medium: '#f59e0b',
  high: '#ef4444',
};

const priorityLabels: Record<Priority, string> = {
  low: 'Faible',
  medium: 'Moyen',
  high: 'Élevé',
};

function TodoItem({
  todo,
  onToggle,
  onDelete,
}: {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={() => onToggle(todo.id)}
        style={[
          styles.todoCard,
          isDark ? styles.todoCardDark : styles.todoCardLight,
        ]}>
        {/* Priority bar */}
        <View
          style={[
            styles.priorityBar,
            { backgroundColor: priorityColors[todo.priority] },
          ]}
        />

        <View style={styles.todoContent}>
          {/* Checkbox */}
          <View
            style={[
              styles.checkbox,
              todo.completed && {
                backgroundColor: priorityColors[todo.priority],
                borderColor: priorityColors[todo.priority],
              },
              !todo.completed && (isDark ? styles.checkboxDark : styles.checkboxLight),
            ]}>
            {todo.completed && (
              <Text style={styles.checkmark}>✓</Text>
            )}
          </View>

          <View style={styles.todoTextContainer}>
            <Text
              style={[
                styles.todoText,
                isDark ? styles.textDark : styles.textLight,
                todo.completed && styles.todoTextCompleted,
              ]}>
              {todo.text}
            </Text>
            <View style={styles.badgeRow}>
              <View
                style={[
                  styles.priorityBadge,
                  { backgroundColor: priorityColors[todo.priority] + '22' },
                ]}>
                <Text
                  style={[
                    styles.priorityBadgeText,
                    { color: priorityColors[todo.priority] },
                  ]}>
                  {priorityLabels[todo.priority]}
                </Text>
              </View>
              {todo.completed && (
                <View style={styles.doneBadge}>
                  <Text style={styles.doneBadgeText}>Terminé ✓</Text>
                </View>
              )}
            </View>
          </View>

          <TouchableOpacity
            onPress={() => onDelete(todo.id)}
            style={styles.deleteBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Text style={styles.deleteIcon}>🗑</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function HomeScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'Apprendre React Native avec Expo', completed: false, priority: 'high', createdAt: new Date() },
    { id: '2', text: 'Créer une belle interface utilisateur', completed: true, priority: 'medium', createdAt: new Date() },
    { id: '3', text: 'Pratiquer les animations', completed: false, priority: 'low', createdAt: new Date() },
  ]);
  const [inputText, setInputText] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<Priority>('medium');
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');

  const inputAnim = useRef(new Animated.Value(0)).current;

  const handleFocus = () => {
    Animated.timing(inputAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };
  const handleBlur = () => {
    Animated.timing(inputAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const inputBorderColor = inputAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#334155', '#6366f1'],
  });

  const addTodo = () => {
    if (inputText.trim() === '') {
      Alert.alert('Attention', 'Veuillez entrer une tâche.');
      return;
    }
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: inputText.trim(),
      completed: false,
      priority: selectedPriority,
      createdAt: new Date(),
    };
    setTodos(prev => [newTodo, ...prev]);
    setInputText('');
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    Alert.alert('Supprimer', 'Voulez-vous supprimer cette tâche ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => setTodos(prev => prev.filter(t => t.id !== id)),
      },
    ]);
  };

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'done') return t.completed;
    return true;
  });

  const completedCount = todos.filter(t => t.completed).length;
  const progress = todos.length > 0 ? completedCount / todos.length : 0;

  return (
    <SafeAreaView style={[styles.safe, isDark ? styles.bgDark : styles.bgLight]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerEmoji}>📋</Text>
          <View>
            <Text style={[styles.headerTitle, isDark ? styles.textDark : styles.textLight]}>
              Mes Tâches
            </Text>
            <Text style={styles.headerSub}>
              {completedCount}/{todos.length} terminées
            </Text>
          </View>
        </View>

        {/* Progress bar */}
        <View style={styles.progressContainer}>
          <View style={[styles.progressBg, isDark ? styles.progressBgDark : styles.progressBgLight]}>
            <Animated.View
              style={[
                styles.progressFill,
                { width: `${progress * 100}%` },
              ]}
            />
          </View>
          <Text style={styles.progressText}>{Math.round(progress * 100)}%</Text>
        </View>

        {/* Input */}
        <Animated.View
          style={[
            styles.inputWrapper,
            isDark ? styles.inputWrapperDark : styles.inputWrapperLight,
            { borderColor: inputBorderColor },
          ]}>
          <TextInput
            style={[styles.input, isDark ? styles.textDark : styles.textLight]}
            placeholder="Ajouter une nouvelle tâche..."
            placeholderTextColor={isDark ? '#64748b' : '#94a3b8'}
            value={inputText}
            onChangeText={setInputText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onSubmitEditing={addTodo}
            returnKeyType="done"
          />
        </Animated.View>

        {/* Priority selector */}
        <View style={styles.prioritySelector}>
          <Text style={[styles.priorityLabel, isDark ? styles.textMutedDark : styles.textMutedLight]}>
            Priorité :
          </Text>
          {(['low', 'medium', 'high'] as Priority[]).map(p => (
            <TouchableOpacity
              key={p}
              onPress={() => setSelectedPriority(p)}
              style={[
                styles.priorityChip,
                { borderColor: priorityColors[p] },
                selectedPriority === p && { backgroundColor: priorityColors[p] },
              ]}>
              <Text
                style={[
                  styles.priorityChipText,
                  { color: selectedPriority === p ? '#fff' : priorityColors[p] },
                ]}>
                {priorityLabels[p]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Add button */}
        <TouchableOpacity style={styles.addBtn} onPress={addTodo} activeOpacity={0.85}>
          <Text style={styles.addBtnText}>+ Ajouter la tâche</Text>
        </TouchableOpacity>

        {/* Filter tabs */}
        <View style={[styles.filterRow, isDark ? styles.filterRowDark : styles.filterRowLight]}>
          {(['all', 'active', 'done'] as const).map(f => (
            <TouchableOpacity
              key={f}
              onPress={() => setFilter(f)}
              style={[styles.filterBtn, filter === f && styles.filterBtnActive]}>
              <Text
                style={[
                  styles.filterBtnText,
                  filter === f ? styles.filterBtnTextActive : (isDark ? styles.textMutedDark : styles.textMutedLight),
                ]}>
                {f === 'all' ? 'Tout' : f === 'active' ? 'En cours' : 'Terminées'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Todo list */}
        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TodoItem todo={item} onToggle={toggleTodo} onDelete={deleteTodo} />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyEmoji}>🎉</Text>
              <Text style={[styles.emptyText, isDark ? styles.textMutedDark : styles.textMutedLight]}>
                {filter === 'done'
                  ? 'Aucune tâche terminée'
                  : filter === 'active'
                  ? 'Aucune tâche en cours'
                  : 'Aucune tâche, ajoutez-en une !'}
              </Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  bgDark: { backgroundColor: '#0f172a' },
  bgLight: { backgroundColor: '#f8fafc' },

  textDark: { color: '#f1f5f9' },
  textLight: { color: '#1e293b' },
  textMutedDark: { color: '#64748b' },
  textMutedLight: { color: '#94a3b8' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  headerEmoji: { fontSize: 36 },
  headerTitle: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5 },
  headerSub: { fontSize: 14, color: '#6366f1', fontWeight: '600', marginTop: 2 },

  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 10,
  },
  progressBg: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBgDark: { backgroundColor: '#1e293b' },
  progressBgLight: { backgroundColor: '#e2e8f0' },
  progressFill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 4,
  },
  progressText: { fontSize: 13, color: '#6366f1', fontWeight: '700', minWidth: 36 },

  inputWrapper: {
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 14,
    borderWidth: 1.5,
    paddingHorizontal: 16,
    paddingVertical: 2,
  },
  inputWrapperDark: { backgroundColor: '#1e293b' },
  inputWrapperLight: { backgroundColor: '#ffffff' },
  input: { fontSize: 16, paddingVertical: 12 },

  prioritySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 12,
  },
  priorityLabel: { fontSize: 14, fontWeight: '600' },
  priorityChip: {
    borderWidth: 1.5,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  priorityChipText: { fontSize: 13, fontWeight: '600' },

  addBtn: {
    marginHorizontal: 20,
    backgroundColor: '#6366f1',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  addBtnText: { color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },

  filterRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 4,
    marginBottom: 14,
  },
  filterRowDark: { backgroundColor: '#1e293b' },
  filterRowLight: { backgroundColor: '#e2e8f0' },
  filterBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 9,
  },
  filterBtnActive: { backgroundColor: '#6366f1' },
  filterBtnText: { fontSize: 14, fontWeight: '600' },
  filterBtnTextActive: { color: '#fff' },

  list: { paddingHorizontal: 20, paddingBottom: 30, gap: 10 },

  todoCard: {
    borderRadius: 16,
    overflow: 'hidden',
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  todoCardDark: { backgroundColor: '#1e293b' },
  todoCardLight: { backgroundColor: '#ffffff' },

  priorityBar: {
    width: 4,
    minHeight: 60,
  },
  todoContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDark: { borderColor: '#475569' },
  checkboxLight: { borderColor: '#cbd5e1' },
  checkmark: { color: '#fff', fontSize: 14, fontWeight: '800' },

  todoTextContainer: { flex: 1, gap: 5 },
  todoText: { fontSize: 15, fontWeight: '500', lineHeight: 20 },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },

  badgeRow: { flexDirection: 'row', gap: 6 },
  priorityBadge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
  priorityBadgeText: { fontSize: 11, fontWeight: '700' },
  doneBadge: { backgroundColor: '#22c55e22', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
  doneBadgeText: { fontSize: 11, fontWeight: '700', color: '#22c55e' },

  deleteBtn: { padding: 4 },
  deleteIcon: { fontSize: 18 },

  emptyContainer: { alignItems: 'center', paddingVertical: 40, gap: 10 },
  emptyEmoji: { fontSize: 48 },
  emptyText: { fontSize: 16, fontWeight: '500', textAlign: 'center' },
});
