import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Image } from 'react-native';
import { useDispatch } from 'react-redux';
import { addPost } from '../store/slices/postsSlice';

const PostScreen = () => {
  const [content, setContent] = useState('');
  const dispatch = useDispatch();

  const handlePost = () => {
    if (content.trim()) {
      dispatch(addPost({
        id: Date.now(),
        content,
        likes: 0,
        comments: 0,
        timestamp: new Date(),
      }));
      setContent('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="What's on your mind?"
        value={content}
        onChangeText={setContent}
        multiline
        maxLength={500}
      />
      <TouchableOpacity
        style={styles.postButton}
        onPress={handlePost}
        disabled={!content.trim()}
      >
        <Text style={styles.postButtonText}>Post</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  postButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  postButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PostScreen;
