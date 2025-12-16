import React, { useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

const SUGGESTION_TOPICS = [
  "Permanent Settlement",
  "Fundamental Rights",
  "Indian Monsoon",
  "Buddhism - Doctrines",
];

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Home">;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const [topic, setTopic] = useState("");

  const handleAnalyse = () => {
    if (topic.trim()) {
      navigation.navigate("Results", { topic: topic.trim() });
    }
  };

  const handleChipPress = (selectedTopic: string) => {
    setTopic(selectedTopic);
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + Spacing.xl,
            paddingBottom: insets.bottom + Spacing.xl,
          },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <ThemedText type="h1" style={styles.title}>
            Prelims Prep
          </ThemedText>
          <ThemedText
            type="body"
            style={[styles.subtitle, { color: theme.textSecondary }]}
          >
            Your UPSC study companion
          </ThemedText>
        </View>

        <View style={styles.inputSection}>
          <View
            style={[
              styles.inputContainer,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: topic ? theme.primary : theme.border,
              },
            ]}
          >
            <Feather
              name="search"
              size={20}
              color={theme.textSecondary}
              style={styles.searchIcon}
            />
            <TextInput
              style={[styles.input, { color: theme.text }]}
              placeholder="What topic did you study today?"
              placeholderTextColor={theme.textSecondary}
              value={topic}
              onChangeText={setTopic}
              returnKeyType="done"
              onSubmitEditing={handleAnalyse}
            />
          </View>

          <View style={styles.chipsContainer}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsContent}
            >
              {SUGGESTION_TOPICS.map((suggestion) => (
                <Pressable
                  key={suggestion}
                  onPress={() => handleChipPress(suggestion)}
                  style={({ pressed }) => [
                    styles.chip,
                    {
                      backgroundColor: theme.backgroundDefault,
                      borderColor:
                        topic === suggestion ? theme.primary : theme.border,
                      opacity: pressed ? 0.7 : 1,
                    },
                  ]}
                >
                  <ThemedText type="small">{suggestion}</ThemedText>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <Button
            onPress={handleAnalyse}
            disabled={!topic.trim()}
            style={styles.analyseButton}
          >
            Analyse for Prelims
          </Button>

          <Pressable
            style={({ pressed }) => [
              styles.photoLink,
              { opacity: pressed ? 0.5 : 1 },
            ]}
          >
            <Feather name="camera" size={16} color={theme.textSecondary} />
            <ThemedText
              type="small"
              style={[styles.photoText, { color: theme.textSecondary }]}
            >
              Add photo of notes (optional)
            </ThemedText>
          </Pressable>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
  },
  header: {
    alignItems: "center",
    marginTop: Spacing["3xl"],
    marginBottom: Spacing["2xl"],
  },
  title: {
    textAlign: "center",
  },
  subtitle: {
    marginTop: Spacing.sm,
    textAlign: "center",
  },
  inputSection: {
    flex: 1,
    justifyContent: "center",
    paddingBottom: Spacing["3xl"],
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    paddingHorizontal: Spacing.lg,
  },
  searchIcon: {
    marginRight: Spacing.md,
  },
  input: {
    flex: 1,
    fontSize: 16,
    height: "100%",
  },
  chipsContainer: {
    marginTop: Spacing.lg,
  },
  chipsContent: {
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  analyseButton: {
    marginTop: Spacing.xl,
    borderRadius: BorderRadius.sm,
  },
  photoLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.xl,
    padding: Spacing.md,
  },
  photoText: {
    marginLeft: Spacing.sm,
  },
});
