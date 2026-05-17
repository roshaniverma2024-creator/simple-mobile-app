import React, {useEffect, useCallback, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
  ListRenderItem,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useAppDispatch, useAppSelector} from '@redux/hooks';
import {
  fetchPosts,
  loadPersistedPosts,
  resetPagination,
  setSelectedPost,
} from '@redux/slices/postsSlice';
import {Post, NavigationProps} from '@types/index';

type HomeScreenNavigationProp = NativeStackNavigationProp<NavigationProps, 'Home'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<HomeScreenProps> = ({navigation}) => {
  const dispatch = useAppDispatch();
  const {items, loading, error, hasMore, currentPage} = useAppSelector(
    state => state.posts,
  );
  const {hasInitialized} = useAppSelector(state => state.app);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const initializeScreen = async () => {
      try {
        await dispatch(loadPersistedPosts()).unwrap();
      } catch (err) {
        console.warn('Failed to load persisted posts');
      } finally {
        setIsInitializing(false);
      }
    };

    if (hasInitialized && isInitializing) {
      initializeScreen();
    }
  }, [hasInitialized, dispatch, isInitializing]);

  // Set header buttons
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => navigation.navigate('Search')}
          style={styles.headerButton}
        >
          <Text style={styles.headerButtonText}>🔍</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const handleLoadMore = useCallback(() => {
    if (!loading && hasMore) {
      dispatch(fetchPosts(currentPage));
    }
  }, [dispatch, loading, hasMore, currentPage]);

  const handleRefresh = useCallback(() => {
    dispatch(resetPagination());
    dispatch(fetchPosts(1));
  }, [dispatch]);

  const handlePostPress = useCallback(
    (post: Post) => {
      dispatch(setSelectedPost(post));
      navigation.navigate('Details', {postId: post.id});
    },
    [dispatch, navigation],
  );

  const renderPostItem: ListRenderItem<Post> = ({item}) => (
    <TouchableOpacity
      style={styles.postItem}
      onPress={() => handlePostPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.postContent}>
        <Text style={styles.postTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.postBody} numberOfLines={3}>
          {item.body}
        </Text>
        <Text style={styles.postId}>Post #{item.id}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (!loading || items.length === 0) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  };

  const renderEmptyComponent = () => {
    if (isInitializing) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading posts...</Text>
        </View>
      );
    }

    if (error && items.length === 0) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>Error: {error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={handleRefresh}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (items.length === 0) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>No posts available</Text>
          <TouchableOpacity
            style={styles.loadButton}
            onPress={handleRefresh}
          >
            <Text style={styles.loadButtonText}>Load Posts</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={styles.container}>
      {items.length > 0 ? (
        <FlatList
          data={items}
          renderItem={renderPostItem}
          keyExtractor={item => `${item.id}`}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          refreshControl={
            <RefreshControl
              refreshing={loading && items.length > 0}
              onRefresh={handleRefresh}
              tintColor="#007AFF"
            />
          }
          scrollIndicatorInsets={{right: 1}}
        />
      ) : (
        renderEmptyComponent()
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  postItem: {
    backgroundColor: 'white',
    marginVertical: 4,
    marginHorizontal: 8,
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  postContent: {
    padding: 12,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  postBody: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  postId: {
    fontSize: 12,
    color: '#999',
  },
  footer: {
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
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
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 6,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loadButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 6,
  },
  loadButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  headerButton: {
    paddingRight: 12,
  },
  headerButtonText: {
    fontSize: 20,
  },
});

export default HomeScreen;
