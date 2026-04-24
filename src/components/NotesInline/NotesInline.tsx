import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../../utils/theme';
import { NoteContextType, StudyNote } from '../../types';
import { useApp } from '../../context/AppContext';
import NoteEditor from '../NoteEditor/NoteEditor';

type Props = {
  contextType: NoteContextType;
  contextId: string;
  contextLabel: string;
};

const formatDate = (ts: number) => {
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const NotesInline: React.FC<Props> = ({ contextType, contextId, contextLabel }) => {
  const { getNotesForContext } = useApp();
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<StudyNote | null>(null);

  const list = getNotesForContext(contextType, contextId);

  const openAdd = () => {
    setEditing(null);
    setEditorOpen(true);
  };

  const openEdit = (note: StudyNote) => {
    setEditing(note);
    setEditorOpen(true);
  };

  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>My Study Notes</Text>
        <TouchableOpacity onPress={openAdd} activeOpacity={0.88} style={styles.addBtn}>
          <Text style={styles.addBtnText}>{'+ Add'}</Text>
        </TouchableOpacity>
      </View>

      {list.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>{'\uD83D\uDCDD'}</Text>
          <Text style={styles.emptyTitle}>No notes yet</Text>
          <Text style={styles.emptyText}>
            Jot down what stood out to you about this topic. Your notes stay on this
            device.
          </Text>
        </View>
      ) : (
        list.map(note => (
          <TouchableOpacity
            key={note.id}
            activeOpacity={0.88}
            onPress={() => openEdit(note)}
            style={styles.noteCard}>
            {note.title ? (
              <Text style={styles.noteTitle} numberOfLines={1}>
                {note.title}
              </Text>
            ) : null}
            <Text style={styles.noteText} numberOfLines={4}>
              {note.text}
            </Text>
            <Text style={styles.noteDate}>Edited {formatDate(note.updatedAt)}</Text>
          </TouchableOpacity>
        ))
      )}

      <NoteEditor
        visible={editorOpen}
        onClose={() => setEditorOpen(false)}
        contextType={contextType}
        contextId={contextId}
        contextLabel={contextLabel}
        editing={editing}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginTop: 22,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  addBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
  },
  addBtnText: {
    color: '#1A0B2E',
    fontSize: 12,
    fontWeight: '800',
  },
  emptyCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.12)',
  },
  emptyEmoji: {
    fontSize: 28,
    marginBottom: 6,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '800',
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 4,
  },
  noteCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
  },
  noteTitle: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 6,
  },
  noteText: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 19,
  },
  noteDate: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 8,
  },
});

export default NotesInline;
