import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS } from '../../utils/theme';
import { NoteContextType, StudyNote } from '../../types';
import { useApp } from '../../context/AppContext';

type Props = {
  visible: boolean;
  onClose: () => void;
  contextType: NoteContextType;
  contextId?: string | null;
  contextLabel?: string | null;
  editing?: StudyNote | null;
};

const NoteEditor: React.FC<Props> = ({
  visible,
  onClose,
  contextType,
  contextId,
  contextLabel,
  editing,
}) => {
  const { addNote, updateNote, deleteNote } = useApp();
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setText(editing.text);
    } else {
      setTitle('');
      setText('');
    }
  }, [editing, visible]);

  const canSave = text.trim().length > 0;
  const isEditing = !!editing;

  const handleSave = () => {
    if (!canSave) {
      return;
    }
    if (isEditing && editing) {
      updateNote(editing.id, { title, text });
    } else {
      addNote({
        title,
        text,
        contextType,
        contextId: contextId ?? null,
        contextLabel: contextLabel ?? null,
      });
    }
    onClose();
  };

  const handleDelete = () => {
    if (!editing) {
      return;
    }
    Alert.alert(
      'Delete note?',
      'This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteNote(editing.id);
            onClose();
          },
        },
      ],
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={20}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={styles.handleBar} />
              <View style={styles.headerRow}>
                <Text style={styles.headerTitle}>
                  {isEditing ? 'Edit Note' : 'New Note'}
                </Text>
                <TouchableOpacity onPress={onClose} hitSlop={12}>
                  <Text style={styles.closeIcon}>{'\u2715'}</Text>
                </TouchableOpacity>
              </View>

              {contextLabel ? (
                <View style={styles.contextPill}>
                  <Text style={styles.contextEmoji}>{'\uD83D\uDCCE'}</Text>
                  <Text style={styles.contextText} numberOfLines={1}>
                    Linked to: {contextLabel}
                  </Text>
                </View>
              ) : (
                <View style={[styles.contextPill, styles.contextPillFree]}>
                  <Text style={styles.contextEmoji}>{'\uD83D\uDCDD'}</Text>
                  <Text style={styles.contextText}>Free-form note</Text>
                </View>
              )}

              <Text style={styles.label}>Title (optional)</Text>
              <TextInput
                style={styles.titleInput}
                placeholder="Short title"
                placeholderTextColor={COLORS.textMuted}
                value={title}
                onChangeText={setTitle}
                maxLength={80}
                returnKeyType="next"
              />

              <Text style={styles.label}>Note</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Write your observations, questions or key points..."
                placeholderTextColor={COLORS.textMuted}
                value={text}
                onChangeText={setText}
                multiline
                textAlignVertical="top"
                maxLength={2000}
              />
              <Text style={styles.counter}>{text.length}/2000</Text>

              <View style={styles.actionsRow}>
                {isEditing ? (
                  <TouchableOpacity
                    onPress={handleDelete}
                    style={styles.deleteBtn}
                    activeOpacity={0.85}>
                    <Text style={styles.deleteBtnText}>Delete</Text>
                  </TouchableOpacity>
                ) : (
                  <View style={{ flex: 1 }} />
                )}
                <TouchableOpacity
                  onPress={handleSave}
                  style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]}
                  disabled={!canSave}
                  activeOpacity={0.85}>
                  <Text style={styles.saveBtnText}>
                    {isEditing ? 'Save changes' : 'Save note'}
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.backgroundDark,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 28,
    maxHeight: '92%',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,215,0,0.2)',
  },
  handleBar: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  headerTitle: {
    color: COLORS.primary,
    fontSize: 20,
    fontWeight: '800',
  },
  closeIcon: {
    color: COLORS.textSecondary,
    fontSize: 22,
    fontWeight: '700',
  },
  contextPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,215,0,0.12)',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.25)',
  },
  contextPillFree: {
    backgroundColor: 'rgba(157,78,221,0.15)',
    borderColor: 'rgba(157,78,221,0.3)',
  },
  contextEmoji: {
    fontSize: 14,
    marginRight: 8,
  },
  contextText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
    flexShrink: 1,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
    marginBottom: 6,
  },
  titleInput: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
    color: COLORS.text,
    fontSize: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.12)',
  },
  textInput: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: COLORS.text,
    fontSize: 15,
    minHeight: 160,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.12)',
  },
  counter: {
    color: COLORS.textMuted,
    fontSize: 11,
    textAlign: 'right',
    marginTop: 6,
    marginBottom: 18,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deleteBtn: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.error,
    marginRight: 10,
  },
  deleteBtnText: {
    color: COLORS.error,
    fontSize: 14,
    fontWeight: '800',
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  saveBtnDisabled: {
    opacity: 0.4,
  },
  saveBtnText: {
    color: '#1A0B2E',
    fontSize: 14,
    fontWeight: '800',
  },
});

export default NoteEditor;
