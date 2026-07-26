import { StyleSheet, View } from "react-native";
import { Divider, Surface } from "react-native-paper";

import AppText from "@/components/common/AppText";

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  date: string;
}

interface TimelineCardProps {
  items: TimelineItem[];
}

export default function TimelineCard({ items }: TimelineCardProps) {
  return (
    <Surface style={styles.container} elevation={1}>
      <AppText variant="title" style={styles.title}>
        Timeline
      </AppText>

      {items.map((item, index) => (
        <View key={item.id}>
          <View style={styles.row}>
            <View style={styles.dot} />

            <View style={styles.content}>
              <AppText variant="body">{item.title}</AppText>

              {item.description && (
                <AppText variant="bodySmall" style={styles.description}>
                  {item.description}
                </AppText>
              )}

              <AppText variant="caption" style={styles.date}>
                {item.date}
              </AppText>
            </View>
          </View>

          {index !== items.length - 1 && <Divider style={styles.divider} />}
        </View>
      ))}
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    borderRadius: 20,
    marginBottom: 20,
  },

  title: {
    marginBottom: 18,
  },

  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#FF7A00",
    marginTop: 6,
    marginRight: 14,
  },

  content: {
    flex: 1,
    paddingBottom: 18,
  },

  description: {
    marginTop: 4,
    color: "#666",
  },

  date: {
    marginTop: 6,
    color: "#999",
  },

  divider: {
    marginLeft: 6,
    marginBottom: 18,
  },
});
