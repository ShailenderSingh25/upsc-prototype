import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Results">;
type ResultsRouteProp = RouteProp<RootStackParamList, "Results">;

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

  const handleTryAnother = () => {
    navigation.navigate("Home");
  };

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
          <View style={styles.prioritySection}>
            <ThemedText
              type="h3"
              style={[styles.priorityTitle, { color: theme.accent }]}
            >
              High Priority
            </ThemedText>
            <BulletPoint
              text="Key dates and timeline of implementation"
              color={theme.accent}
            />
            <BulletPoint
              text="Main features and provisions"
              color={theme.accent}
            />
            <BulletPoint
              text="Impact on revenue collection system"
              color={theme.accent}
            />
          </View>

          <View style={styles.prioritySection}>
            <ThemedText
              type="h3"
              style={[styles.priorityTitle, { color: theme.primary }]}
            >
              Medium Priority
            </ThemedText>
            <BulletPoint
              text="Comparison with other land revenue systems"
              color={theme.primary}
            />
            <BulletPoint
              text="Regional variations in implementation"
              color={theme.primary}
            />
          </View>

          <View style={styles.prioritySection}>
            <ThemedText
              type="h3"
              style={[styles.priorityTitle, { color: theme.textSecondary }]}
            >
              Low Priority / Can Skip
            </ThemedText>
            <BulletPoint
              text="Detailed administrative procedures"
              color={theme.textSecondary}
            />
          </View>
        </SectionCard>

        <SectionCard title="What's missing but important">
          <BulletPoint text="Connection with Ryotwari and Mahalwari systems" />
          <BulletPoint text="Role of Lord Cornwallis and the Charter Act context" />
          <BulletPoint text="Long-term socio-economic consequences" />
        </SectionCard>

        <SectionCard title="Previously asked questions">
          <MCQQuestion
            questionNumber={1}
            question="With reference to the land revenue system in British India, which of the following statements is/are correct?"
            options={[
              "Permanent Settlement fixed the land revenue in perpetuity",
              "It was introduced by Lord Wellesley",
              "Zamindars became owners of the land",
              "Revenue demand was revised every year",
            ]}
            correctAnswer="A and C"
          />
          <View style={styles.mcqSpacer} />
          <MCQQuestion
            questionNumber={2}
            question="The main objective of introducing the Permanent Settlement was to:"
            options={[
              "Increase agricultural production",
              "Create a loyal class of landlords",
              "Protect the rights of peasants",
              "Reduce the burden of revenue collection",
            ]}
            correctAnswer="B"
          />
        </SectionCard>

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
