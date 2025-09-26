import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  Text,
} from "react-native";
import { fetchNews } from "../services/NewsService";
import ArticleItem from "../components/ArticleItem";

export default function HomeScreen() {
  const [articles, setArticles] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadArticles(page);
  }, [page]);

  const loadArticles = async (pageNum: number, refresh = false) => {
    try {
      setLoading(true);
      const newArticles = await fetchNews(pageNum);
      setArticles(refresh ? newArticles : [...articles, ...newArticles]);
    } catch (err) {
      setError("Failed to fetch news");
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setPage(1);
    loadArticles(1, true).then(() => setRefreshing(false));
  };

  const handleLoadMore = () => {
    if (!loading) {
      setPage(page + 1);
    }
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      {error ? <Text style={{ color: "red" }}>{error}</Text> : null}
      <FlatList
        data={articles}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <ArticleItem
            title={item.title}
            description={item.description}
            urlToImage={item.urlToImage}
          />
        )}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListFooterComponent={
          loading ? <ActivityIndicator size="large" color="blue" /> : null
        }
      />
    </View>
  );
}
