import React, { useEffect, useRef } from "react";
import { View, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { apiRequest } from "@/lib/query-client";
import { useAuth } from "@/contexts/AuthContext";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Results">;
type ResultsRouteProp = RouteProp<RootStackParamList, "Results">;

interface AnalysisData {
  high_priority: string[];
  medium_priority: string[];
  low_priority: string[];
  missing_but_important: string[];
  pyqs: {
    question: string;
    options: string[];
    answer: string;
  }[];
}

interface BulletPointProps {
  text: string;
  color?: string;
}

function BulletPoint({ text, color }: BulletPointProps) {
  const { theme } = useTheme();
  return (
    <View style={styles.bulletContainer}>
      <View
        style={[
          styles.bullet,
          { backgroundColor: color || theme.textSecondary },
        ]}
      />
      <ThemedText type="body" style={styles.bulletText}>
        {text}
      </ThemedText>
    </View>
  );
}

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
}

function SectionCard({ title, children }: SectionCardProps) {
  const { theme } = useTheme();
  return (
    <View
      style={[styles.sectionCard, { backgroundColor: theme.backgroundDefault }]}
    >
      <ThemedText type="h2" style={styles.sectionTitle}>
        {title}
      </ThemedText>
      {children}
    </View>
  );
}

interface MCQProps {
  questionNumber: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

function MCQQuestion({ questionNumber, question, options, correctAnswer }: MCQProps) {
  const { theme } = useTheme();
  return (
    <View style={[styles.mcqContainer, { backgroundColor: theme.backgroundSecondary }]}>
      <ThemedText type="caption" style={{ color: theme.textSecondary }}>
        Question {questionNumber}
      </ThemedText>
      <ThemedText type="body" style={styles.mcqQuestion}>
        {question}
      </ThemedText>
      <View style={styles.optionsContainer}>
        {options.map((option, index) => (
          <ThemedText key={index} type="small" style={styles.option}>
            {String.fromCharCode(65 + index)}. {option}
          </ThemedText>
        ))}
      </View>
      <ThemedText type="small" style={[styles.correctAnswer, { color: theme.success }]}>
        Correct Answer: {correctAnswer}
      </ThemedText>
    </View>
  );
}

export default function ResultsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ResultsRouteProp>();
  const { theme } = useTheme();
  const { topic } = route.params;
  const { user, token } = useAuth();
  const queryClient = useQueryClient();
  const hasSaved = useRef(false);

  const { data, isLoading, isError } = useQuery<AnalysisData>({
    queryKey: ["/api/analyse", topic],
    queryFn: async () => {
      const response = await apiRequest("POST", "/api/analyse", { topic });
      return response.json();
    },
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  useEffect(() => {
    if (data && user && token && !hasSaved.current) {
      hasSaved.current = true;
      apiRequest("POST", "/api/topics", { topic, analysisData: data }, token)
        .then(() => {
          queryClient.invalidateQueries({ queryKey: ["/api/topics", user.id] });
        })
        .catch(console.error);
    }
  }, [data, user, token, topic, queryClient]);

  const handleTryAnother = () => {
    navigation.navigate("Home");
  };

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <View style={[styles.loadingContainer, { paddingTop: headerHeight + Spacing.xl }]}>
          <ActivityIndicator size="large" color={theme.primary} />
          <ThemedText type="body" style={styles.loadingText}>
            Analyzing "{topic}" for Prelims...
          </ThemedText>
        </View>
      </ThemedView>
    );
  }

  if (isError) {
    return (
      <ThemedView style={styles.container}>
        <View style={[styles.loadingContainer, { paddingTop: headerHeight + Spacing.xl }]}>
          <ThemedText type="h2" style={styles.errorTitle}>
            Analysis Failed
          </ThemedText>
          <ThemedText type="body" style={[styles.errorText, { color: theme.textSecondary }]}>
            Unable to analyze this topic. Please try again.
          </ThemedText>
          <Button onPress={handleTryAnother} style={styles.retryButton}>
            Try Another Topic
          </Button>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: insets.bottom + Spacing.xl,
          },
        ]}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
      >
        <ThemedText type="h1" style={styles.topicTitle}>
          {topic}
        </ThemedText>

        <SectionCard title="Prelims Priority Map">
          {data?.high_priority && data.high_priority.length > 0 ? (
            <View style={styles.prioritySection}>
              <ThemedText
                type="h3"
                style={[styles.priorityTitle, { color: theme.accent }]}
              >
                High Priority
              </ThemedText>
              {data.high_priority.map((point, index) => (
                <BulletPoint key={index} text={point} color={theme.accent} />
              ))}
            </View>
          ) : null}

          {data?.medium_priority && data.medium_priority.length > 0 ? (
            <View style={styles.prioritySection}>
              <ThemedText
                type="h3"
                style={[styles.priorityTitle, { color: theme.primary }]}
              >
                Medium Priority
              </ThemedText>
              {data.medium_priority.map((point, index) => (
                <BulletPoint key={index} text={point} color={theme.primary} />
              ))}
            </View>
          ) : null}

          {data?.low_priority && data.low_priority.length > 0 ? (
            <View style={styles.prioritySection}>
              <ThemedText
                type="h3"
                style={[styles.priorityTitle, { color: theme.textSecondary }]}
              >
                Low Priority / Can Skip
              </ThemedText>
              {data.low_priority.map((point, index) => (
                <BulletPoint key={index} text={point} color={theme.textSecondary} />
              ))}
            </View>
          ) : null}
        </SectionCard>

        {data?.missing_but_important && data.missing_but_important.length > 0 ? (
          <SectionCard title="What's missing but important">
            {data.missing_but_important.map((point, index) => (
              <BulletPoint key={index} text={point} />
            ))}
          </SectionCard>
        ) : null}

        {data?.pyqs && data.pyqs.length > 0 ? (
          <SectionCard title="Sample Questions">
            {data.pyqs.map((pyq, index) => (
              <View key={index}>
                {index > 0 ? <View style={styles.mcqSpacer} /> : null}
                <MCQQuestion
                  questionNumber={index + 1}
                  question={pyq.question}
                  options={pyq.options}
                  correctAnswer={pyq.answer}
                />
              </View>
            ))}
          </SectionCard>
        ) : null}

        <Button onPress={handleTryAnother} style={styles.tryAnotherButton}>
          Try another topic
        </Button>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  loadingText: {
    marginTop: Spacing.lg,
    textAlign: "center",
  },
  errorTitle: {
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  errorText: {
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  retryButton: {
    borderRadius: BorderRadius.sm,
  },
  topicTitle: {
    marginBottom: Spacing.xl,
  },
  sectionCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  prioritySection: {
    marginBottom: Spacing.lg,
  },
  priorityTitle: {
    marginBottom: Spacing.sm,
  },
  bulletContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 8,
    marginRight: Spacing.md,
  },
  bulletText: {
    flex: 1,
  },
  mcqContainer: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.xs,
  },
  mcqQuestion: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },
  optionsContainer: {
    marginBottom: Spacing.md,
  },
  option: {
    marginBottom: Spacing.md,
  },
  correctAnswer: {
    fontWeight: "600",
  },
  mcqSpacer: {
    height: Spacing.lg,
  },
  tryAnotherButton: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
    borderRadius: BorderRadius.sm,
  },
});
