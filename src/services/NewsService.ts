import AsyncStorage from "@react-native-async-storage/async-storage";

const API_KEY = "1c20fd16ee2e42e196036976734f5ffd"; 
const PAGE_SIZE = 10;

export async function fetchNews(page: number) {
  const cacheKey = `news_page_${page}`;

  const cached = await AsyncStorage.getItem(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }

  const response = await fetch(
    `https://newsapi.org/v2/top-headlines?country=us&pageSize=${PAGE_SIZE}&page=${page}&apiKey=${API_KEY}`
  );
  const data = await response.json();

  if (data.articles) {
    await AsyncStorage.setItem(cacheKey, JSON.stringify(data.articles));
  }

  return data.articles || [];
}
