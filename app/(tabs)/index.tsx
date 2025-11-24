import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet, 
  Alert, 
  Modal,
  useWindowDimensions,
  ScrollView
} from 'react-native';

type Note = {
  id: string;
  title: string;
  content: string;
  category: string;
  createdAt: string;
  updatedAt?: string;
};

export default function NotesScreen() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      title: 'Welcome Note',
      content: 'This is your first note. You can edit or delete it.',
      category: 'personal',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2', 
      title: 'Shopping List',
      content: 'Milk, Eggs, Bread, Fruits',
      category: 'personal',
      createdAt: new Date('2024-11-20').toISOString(),
    },
    {
      id: '3',
      title: 'Work Meeting',
      content: 'Discuss project timeline and deliverables',
      category: 'work',
      createdAt: new Date('2024-11-22').toISOString(),
    },
  ]);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [newNoteCategory, setNewNoteCategory] = useState('personal');
  const [editNoteTitle, setEditNoteTitle] = useState('');
  const [editNoteContent, setEditNoteContent] = useState('');
  const [editNoteCategory, setEditNoteCategory] = useState('personal');
  
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  // FIXED DELETE FUNCTION
  const deleteNote = (id: string) => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedNotes = notes.filter(note => note.id !== id);
            setNotes(updatedNotes);
            Alert.alert('Success', 'Note deleted successfully!');
          }
        }
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Logout feature coming soon!');
  };

  const openAddModal = () => {
    setShowAddModal(true);
    setNewNoteTitle('');
    setNewNoteContent('');
    setNewNoteCategory('personal');
  };

  const openEditModal = (note: Note) => {
    setCurrentNote(note);
    setEditNoteTitle(note.title);
    setEditNoteContent(note.content);
    setEditNoteCategory(note.category);
    setShowEditModal(true);
  };

  const closeModals = () => {
    setShowAddModal(false);
    setShowEditModal(false);
    setCurrentNote(null);
  };

  // ADD NEW NOTE
  const handleAddNote = () => {
    if (!newNoteContent.trim()) {
      Alert.alert('Error', 'Note content is required');
      return;
    }

    const newNote: Note = {
      id: Date.now().toString(),
      title: newNoteTitle || 'Untitled',
      content: newNoteContent,
      category: newNoteCategory,
      createdAt: new Date().toISOString(),
    };

    setNotes([newNote, ...notes]);
    Alert.alert('Success', 'Note added successfully!');
    closeModals();
  };

  // EDIT EXISTING NOTE
  const handleEditNote = () => {
    if (!editNoteContent.trim()) {
      Alert.alert('Error', 'Note content is required');
      return;
    }

    if (!currentNote) return;

    const updatedNotes = notes.map(note => 
      note.id === currentNote.id 
        ? {
            ...note,
            title: editNoteTitle || 'Untitled',
            content: editNoteContent,
            category: editNoteCategory,
            updatedAt: new Date().toISOString()
          }
        : note
    );

    setNotes(updatedNotes);
    Alert.alert('Success', 'Note updated successfully!');
    closeModals();
  };

  // Filter and sort notes
  const filteredNotes = notes
    .filter(note => 
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
    });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, isTablet && styles.headerTablet]}>
        <Text style={[styles.title, isTablet && styles.titleTablet]}>My Notes App</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={[styles.logoutText, isTablet && styles.logoutTextTablet]}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Search and Sort Controls */}
      <View style={[styles.controls, isTablet && styles.controlsTablet]}>
        <TextInput
          style={[styles.searchInput, isTablet && styles.searchInputTablet]}
          placeholder="Search notes..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity 
          style={[styles.sortButton, isTablet && styles.sortButtonTablet]}
          onPress={() => setSortOrder(sortOrder === 'newest' ? 'oldest' : 'newest')}
        >
          <Text style={[styles.sortButtonText, isTablet && styles.sortButtonTextTablet]}>
            Sort: {sortOrder === 'newest' ? '↓ Newest' : '↑ Oldest'}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={[styles.addButton, isTablet && styles.addButtonTablet]} onPress={openAddModal}>
        <Text style={[styles.addButtonText, isTablet && styles.addButtonTextTablet]}>+ Add New Note</Text>
      </TouchableOpacity>

      {filteredNotes.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={[styles.emptyText, isTablet && styles.emptyTextTablet]}>No notes found</Text>
          <Text style={[styles.emptySubtext, isTablet && styles.emptySubtextTablet]}>
            {searchQuery ? 'Try a different search term' : 'Create your first note!'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.noteCard, isTablet && styles.noteCardTablet]}>
              <View style={[styles.noteHeader, isTablet && styles.noteHeaderTablet]}>
                <Text style={[styles.noteTitle, isTablet && styles.noteTitleTablet]}>{item.title}</Text>
                <View style={[styles.noteActions, isTablet && styles.noteActionsTablet]}>
                  <TouchableOpacity onPress={() => openEditModal(item)}>
                    <Text style={[styles.editText, isTablet && styles.editTextTablet]}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => deleteNote(item.id)}>
                    <Text style={[styles.deleteText, isTablet && styles.deleteTextTablet]}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <Text style={[styles.noteCategory, isTablet && styles.noteCategoryTablet]}>{item.category}</Text>
              <Text style={[styles.noteContent, isTablet && styles.noteContentTablet]}>{item.content}</Text>
              <View style={[styles.noteFooter, isTablet && styles.noteFooterTablet]}>
                <Text style={[styles.noteDate, isTablet && styles.noteDateTablet]}>
                  Created: {formatDate(item.createdAt)}
                </Text>
                {item.updatedAt && (
                  <Text style={[styles.noteDate, isTablet && styles.noteDateTablet]}>
                    Updated: {formatDate(item.updatedAt)}
                  </Text>
                )}
              </View>
            </View>
          )}
        />
      )}

      {/* Add Note Modal */}
      <Modal visible={showAddModal} animationType="slide">
        <ScrollView style={[styles.modalContainer, isTablet && styles.modalContainerTablet]}>
          <Text style={[styles.modalTitle, isTablet && styles.modalTitleTablet]}>Add New Note</Text>
          
          <Text style={styles.label}>Title (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter note title..."
            value={newNoteTitle}
            onChangeText={setNewNoteTitle}
          />

          <Text style={styles.label}>Content *</Text>
          <TextInput
            style={[styles.input, styles.contentInput]}
            placeholder="Enter your note content..."
            value={newNoteContent}
            onChangeText={setNewNoteContent}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryContainer}>
            {['personal', 'work', 'study'].map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryButton,
                  newNoteCategory === cat && styles.categoryButtonSelected
                ]}
                onPress={() => setNewNoteCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    newNoteCategory === cat && styles.categoryTextSelected
                  ]}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleAddNote}>
            <Text style={styles.saveButtonText}>Save Note</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={closeModals}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>

      {/* Edit Note Modal */}
      <Modal visible={showEditModal} animationType="slide">
        <ScrollView style={[styles.modalContainer, isTablet && styles.modalContainerTablet]}>
          <Text style={[styles.modalTitle, isTablet && styles.modalTitleTablet]}>Edit Note</Text>
          
          <Text style={styles.label}>Title (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter note title..."
            value={editNoteTitle}
            onChangeText={setEditNoteTitle}
          />

          <Text style={styles.label}>Content *</Text>
          <TextInput
            style={[styles.input, styles.contentInput]}
            placeholder="Enter your note content..."
            value={editNoteContent}
            onChangeText={setEditNoteContent}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryContainer}>
            {['personal', 'work', 'study'].map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryButton,
                  editNoteCategory === cat && styles.categoryButtonSelected
                ]}
                onPress={() => setEditNoteCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    editNoteCategory === cat && styles.categoryTextSelected
                  ]}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleEditNote}>
            <Text style={styles.saveButtonText}>Update Note</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={closeModals}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTablet: {
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  titleTablet: {
    fontSize: 32,
  },
  logoutText: {
    color: '#007AFF',
    fontSize: 16,
  },
  logoutTextTablet: {
    fontSize: 18,
  },
  controls: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  controlsTablet: {
    marginBottom: 30,
    gap: 15,
  },
  searchInput: {
    flex: 1,
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  searchInputTablet: {
    padding: 15,
    fontSize: 16,
  },
  sortButton: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
  },
  sortButtonTablet: {
    padding: 15,
  },
  sortButtonText: {
    fontSize: 14,
    color: '#666',
  },
  sortButtonTextTablet: {
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  addButtonTablet: {
    padding: 20,
    marginBottom: 30,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addButtonTextTablet: {
    fontSize: 18,
  },
  noteCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  noteCardTablet: {
    padding: 20,
    marginBottom: 15,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  noteHeaderTablet: {
    marginBottom: 10,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  noteTitleTablet: {
    fontSize: 22,
  },
  noteActions: {
    flexDirection: 'row',
    gap: 15,
  },
  noteActionsTablet: {
    gap: 20,
  },
  editText: {
    color: '#007AFF',
    fontSize: 12,
  },
  editTextTablet: {
    fontSize: 14,
  },
  deleteText: {
    color: 'red',
    fontSize: 12,
  },
  deleteTextTablet: {
    fontSize: 14,
  },
  noteCategory: {
    color: '#666',
    fontSize: 12,
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  noteCategoryTablet: {
    fontSize: 14,
  },
  noteContent: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  noteContentTablet: {
    fontSize: 16,
    lineHeight: 24,
  },
  noteFooter: {
    flexDirection: 'column',
    gap: 4,
  },
  noteFooterTablet: {
    marginTop: 10,
  },
  noteDate: {
    fontSize: 11,
    color: '#999',
  },
  noteDateTablet: {
    fontSize: 12,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  emptyTextTablet: {
    fontSize: 24,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  emptySubtextTablet: {
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  modalContainerTablet: {
    padding: 40,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalTitleTablet: {
    fontSize: 32,
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
    fontSize: 16,
  },
  contentInput: {
    height: 120,
    textAlignVertical: 'top',
  },
  categoryContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  categoryButton: {
    flex: 1,
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  categoryButtonSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize',
  },
  categoryTextSelected: {
    color: 'white',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#666',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
  },
});
