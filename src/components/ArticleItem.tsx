import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

interface Props {
  title: string;
  description: string;
  urlToImage?: string;
}

const ArticleItem: React.FC<Props> = ({ title, description, urlToImage }) => {
  return (
    <View style={styles.card}>
      {urlToImage ? (
        <Image source={{ uri: urlToImage }} style={styles.image} />
      ) : null}
      <Text style={styles.title}>{title}</Text>
      <Text numberOfLines={2} style={styles.desc}>
        {description}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginBottom: 10,
    borderRadius: 8,
    padding: 10,
    elevation: 2,
  },
  image: { width: "100%", height: 150, borderRadius: 6 },
  title: { fontSize: 16, fontWeight: "bold", marginVertical: 4 },
  desc: { fontSize: 14, color: "#555" },
});

export default ArticleItem;
