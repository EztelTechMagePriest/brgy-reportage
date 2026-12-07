import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import AppHeader from "../../components/common/AppHeader";
import ScreenContainer from "../../components/common/ScreenContainer";
import ReportCard from "../../components/reports/ReportCard";
import { useApp } from "../../storage/AppProvider";

export default function ResidentDashboardScreen({ navigation }) {
  const { currentUser, reports, unreadNotificationsCount, theme } = useApp();
  const residentReports = reports.filter((report) => report.residentId === currentUser.id);
  const styles = createStyles(theme);
  const summary = {
    total: residentReports.length,
    pending: residentReports.filter((report) => report.status === "Pending").length,
    ongoing: residentReports.filter((report) => report.status === "Ongoing").length,
    confirmation: residentReports.filter((report) => report.status === "For Confirmation").length,
  };

  const cards = [
    { label: "Reports", value: summary.total },
    { label: "Pending", value: summary.pending },
    { label: "Ongoing", value: summary.ongoing },
    { label: "Unread", value: unreadNotificationsCount },
  ];

  return (
    <ScreenContainer>
      <AppHeader title="Dashboard" variant="toolbar" />

      <Pressable
        style={({ pressed }) => [styles.primaryAction, pressed && styles.pressed]}
        onPress={() => navigation.navigate("SubmitReport")}
      >
        <Ionicons name="add" size={18} color="#ffffff" />
        <Text style={styles.primaryActionText}>Submit a report</Text>
      </Pressable>

      <View style={styles.summaryRow}>
        {cards.map((item, index) => (
          <View key={item.label} style={[styles.summaryCell, index > 0 && styles.summaryDivider]}>
            <Text style={styles.summaryValue}>{item.value}</Text>
            <Text style={styles.summaryLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent reports</Text>
        <Pressable onPress={() => navigation.navigate("ResidentReports")} hitSlop={8}>
          <Text style={styles.link}>View all</Text>
        </Pressable>
      </View>

      {residentReports.length === 0 ? (
        <Text style={styles.empty}>No reports yet. Anything you submit shows up here with its status.</Text>
      ) : null}

      {residentReports.slice(0, 3).map((report) => (
        <ReportCard
          key={report.id}
          report={report}
          onPress={() => navigation.navigate("ResidentReportDetails", { reportId: report.id })}
        />
      ))}
    </ScreenContainer>
  );
}

function createStyles(theme) {
  return StyleSheet.create({
    primaryAction: {
      minHeight: 48,
      borderRadius: 10,
      backgroundColor: theme.primary,
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      gap: 8,
    },
    pressed: {
      backgroundColor: theme.primaryPressed,
      transform: [{ scale: 0.98 }],
    },
    primaryActionText: {
      color: "#ffffff",
      fontSize: 15,
      fontWeight: "500",
    },
    summaryRow: {
      flexDirection: "row",
      backgroundColor: theme.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.border,
      paddingVertical: 16,
    },
    summaryCell: {
      flex: 1,
      paddingHorizontal: 12,
      gap: 4,
    },
    summaryDivider: {
      borderLeftWidth: 1,
      borderLeftColor: theme.border,
    },
    summaryValue: {
      color: theme.text,
      fontSize: 24,
      fontWeight: "500",
      fontVariant: ["tabular-nums"],
    },
    summaryLabel: {
      color: theme.textMuted,
      fontSize: 13,
    },
    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 8,
    },
    sectionTitle: {
      color: theme.text,
      fontSize: 17,
      fontWeight: "600",
    },
    link: {
      color: theme.link,
      fontSize: 14,
      fontWeight: "500",
    },
    empty: {
      color: theme.textMuted,
      fontSize: 14,
      lineHeight: 20,
    },
  });
}
