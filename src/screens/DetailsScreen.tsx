import React, {useEffect, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ListRenderItem,
} from 'react-native';
import {RouteProp} from '@react-navigation/native';
import {useAppDispatch, useAppSelector} from '@redux/hooks';
import {fetchPostDetails} from '@redux/slices/postsSlice';
import {Comment, NavigationProps} from '@types/index';

type DetailsScreenRouteProp = RouteProp<NavigationProps, 'Details'>;

interface DetailsScreenProps {
  route: DetailsScreenRouteProp;
}

const DetailsScreen: React.FC<DetailsScreenProps> = ({route}) => {
  const {postId} = route.params;
  const dispatch = useAppDispatch();
  const {selectedPost, selectedPostComments, commentsLoading, commentsError} =
    useAppSelector(state => state.posts);

  useEffect(() => {
    if (selectedPost?.id === postId) {
      dispatch(fetchPostDetails(postId));
    }
  }, [postId, dispatch, selectedPost?.id]);

  const renderCommentItem: ListRenderItem<Comment> = ({item}) => (
    <View style={styles.commentItem}>
      <Text style={styles.commentName}>{item.name}</Text>
      <Text style={styles.commentEmail}>{item.email}</Text>
      <Text style={styles.commentBody}>{item.body}</Text>
    </View>
  );

  if (!selectedPost) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>Post not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderHeader = () => (
    <View style={styles.postDetailContainer}>
      <Text style={styles.detailTitle}>{selectedPost.title}</Text>
      <Text style={styles.detailBody}>{selectedPost.body}</Text>
      <View style={styles.divider} />
      <Text style={styles.commentsHeader}>
        Comments ({selectedPostComments.length})
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {selectedPostComments.length > 0 ? (
        <FlatList
          data={selectedPostComments}
          renderItem={renderCommentItem}
          keyExtractor={item => `${item.id}`}
          ListHeaderComponent={renderHeader}
          scrollIndicatorInsets={{right: 1}}
        />
      ) : commentsLoading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading comments...</Text>
        </View>
      ) : commentsError ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>Error: {commentsError}</Text>
        </View>
      ) : (
        <ScrollView style={styles.container}>
          {renderHeader()}
          <View style={styles.centerContainer}>
            <Text style={styles.emptyText}>No comments yet</Text>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  postDetailContainer: {
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 8,
  },
  detailTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
    lineHeight: 28,
  },
  detailBody: {
    fontSize: 15,
    color: '#666',
    lineHeight: 24,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 12,
  },
  commentsHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  commentItem: {
    backgroundColor: 'white',
    marginVertical: 4,
    marginHorizontal: 8,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  commentName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  commentEmail: {
    fontSize: 12,
    color: '#007AFF',
    marginBottom: 8,
  },
  commentBody: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 16,
    color: '#d32f2f',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});

export default DetailsScreen;
