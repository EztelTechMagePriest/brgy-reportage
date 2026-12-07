import { useMemo } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import AppHeader from "../../components/common/AppHeader";
import ScreenContainer from "../../components/common/ScreenContainer";
import StatusBadge from "../../components/common/StatusBadge";
import { STATUS_COLORS } from "../../constants/appConstants";
import { useApp } from "../../storage/AppProvider";
import { buildAnalytics } from "../../utils/analyticsUtils";
import { formatDate, formatTime } from "../../utils/dateUtils";

const INCIDENT_ICONS = {
  "noise complaint": "volume-high-outline",
  "public disturbance": "volume-high-outline",
  "trash / garbage issue": "trash-outline",
  "trash complaint": "trash-outline",
  flooding: "water-outline",
  "water leak": "water-outline",
  "road damage": "construct-outline",
  "broken streetlight": "bulb-outline",
  "drainage problem": "git-network-outline",
  "drainage concern": "git-network-outline",
  "illegal parking": "car-outline",
  vandalism: "color-wand-outline",
  "stray animals": "paw-outline",
};

function getIncidentIcon(incidentType = "") {
  return INCIDENT_ICONS[incidentType.trim().toLowerCase()] || "document-text-outline";
}

function countReportsByStatus(reports, status) {
  return reports.filter((report) => report.status === status).length;
}

function DashboardReportRow({ report, navigation, styles, theme }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.reportRow, pressed && styles.rowPressed]}
      onPress={() => navigation.navigate("AdminReportDetails", { reportId: report.id })}
    >
      <Ionicons name={getIncidentIcon(report.incidentType)} size={18} color={theme.textSoft} style={styles.rowIcon} />
      <View style={styles.reportBody}>
        <View style={styles.reportTopRow}>
          <Text style={styles.reportTitle} numberOfLines={1}>
            {report.incidentType}
          </Text>
          <StatusBadge status={report.status} />
        </View>
        <View style={styles.identityRow}>
          {report.residentName ? (
            <Pressable
              hitSlop={6}
              disabled={!report.residentId}
              onPress={() =>
                navigation.navigate("ResidentProfileView", { userId: report.residentId, isReadOnly: true })
              }
            >
              <Text style={styles.residentLink}>{report.residentName}</Text>
            </Pressable>
          ) : null}
          {report.purok ? <Text style={styles.reportMeta}>· {report.purok}</Text> : null}
        </View>
        <Text style={styles.reportMeta} numberOfLines={1}>
          {report.location?.address || "Location unavailable"} · {formatDate(report.createdAt)}, {formatTime(report.createdAt)}
        </Text>
      </View>
    </Pressable>
  );
}

export default function AdminDashboardScreen({ navigation }) {
  const { reports, unreadNotificationsCount, theme } = useApp();
  const analytics = buildAnalytics(reports);
  const styles = createStyles(theme);
  const today = new Date().toLocaleDateString("en-PH", { weekday: "long", month: "long", day: "numeric" });
  const counts = useMemo(
    () => ({
      Pending: countReportsByStatus(reports, "Pending"),
      Ongoing: countReportsByStatus(reports, "Ongoing"),
      Resolved: countReportsByStatus(reports, "Resolved"),
    }),
    [reports]
  );
  const pendingLine =
    counts.Pending === 0
      ? "No reports waiting for review"
      : `${counts.Pending} ${counts.Pending === 1 ? "report" : "reports"} waiting for review`;

  const quickActions = [
    {
      label: "Add resident",
      subtitle: "Register a new resident account",
      icon: "person-add-outline",
      onPress: () => navigation.navigate("AdminManage", { screen: "AddResidentAccountScreen" }),
    },
    {
      label: "Reports",
      subtitle: "Review, assign and update reports",
      icon: "document-text-outline",
      onPress: () => navigation.navigate("AdminReports"),
    },
  ];

  const metrics = [
    { label: "This week", value: analytics.weeklyTotal },
    { label: "This month", value: analytics.monthlyTotal },
    { label: "This year", value: analytics.yearlyTotal },
    { label: "Unread notifications", value: unreadNotificationsCount },
  ];

  return (
    <ScreenContainer>
      <AppHeader title="Dashboard" variant="toolbar" />

      <View style={styles.intro}>
        <Text style={styles.introDate}>{today}</Text>
        <Text style={styles.introLine}>{pendingLine}</Text>
      </View>

      <View style={styles.statusCard}>
        {Object.entries(counts).map(([status, value], index) => (
          <Pressable
            key={status}
            style={[styles.statusCell, index > 0 && styles.cellDivider]}
            onPress={() => navigation.navigate("AdminReports")}
          >
            <Text style={styles.statusValue}>{value}</Text>
            <View style={styles.statusLabelRow}>
              <View style={[styles.statusDot, { backgroundColor: STATUS_COLORS[status] }]} />
              <Text style={styles.statusLabel}>{status}</Text>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={styles.listCard}>
        {quickActions.map((item, index) => (
          <Pressable
            key={item.label}
            style={({ pressed }) => [styles.actionRow, index > 0 && styles.rowDivider, pressed && styles.rowPressed]}
            onPress={item.onPress}
          >
            <Ionicons name={item.icon} size={18} color={theme.textMuted} style={styles.rowIcon} />
            <View style={styles.actionText}>
              <Text style={styles.actionTitle}>{item.label}</Text>
              <Text style={styles.actionSubtitle}>{item.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.textSoft} />
          </Pressable>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Reports received</Text>
      <View style={styles.metricsGrid}>
        {metrics.map((item) => (
          <View key={item.label} style={styles.metricCard}>
            <Text style={styles.metricValue}>{item.value}</Text>
            <Text style={styles.metricLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Latest reports</Text>
        <Pressable hitSlop={8} onPress={() => navigation.navigate("AdminReports")}>
          <Text style={styles.link}>View all</Text>
        </Pressable>
      </View>

      <View style={styles.listCard}>
        {reports.length > 0 ? (
          reports.slice(0, 3).map((report, index) => (
            <View key={report.id} style={index > 0 && styles.rowDivider}>
              <DashboardReportRow report={report} navigation={navigation} styles={styles} theme={theme} />
            </View>
          ))
        ) : (
          <Text style={styles.empty}>No reports yet</Text>
        )}
      </View>
    </ScreenContainer>
  );
}

function createStyles(theme) {
  const card = {
    backgroundColor: theme.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.border,
  };

  return StyleSheet.create({
    intro: {
      gap: 4,
      paddingTop: 4,
    },
    introDate: {
      color: theme.text,
      fontSize: 24,
      lineHeight: 30,
      fontWeight: "500",
    },
    introLine: {
      color: theme.textMuted,
      fontSize: 15,
      lineHeight: 22,
    },
    statusCard: {
      ...card,
      flexDirection: "row",
      paddingVertical: 16,
    },
    statusCell: {
      flex: 1,
      paddingHorizontal: 16,
      gap: 4,
    },
    cellDivider: {
      borderLeftWidth: 1,
      borderLeftColor: theme.border,
    },
    statusValue: {
      color: theme.text,
      fontSize: 28,
      lineHeight: 32,
      fontWeight: "500",
      fontVariant: ["tabular-nums"],
    },
    statusLabelRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    statusLabel: {
      color: theme.textMuted,
      fontSize: 13,
    },
    listCard: {
      ...card,
      overflow: "hidden",
    },
    actionRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
      minHeight: 60,
    },
    rowDivider: {
      borderTopWidth: 1,
      borderTopColor: theme.border,
    },
    rowPressed: {
      backgroundColor: theme.surfaceMuted,
    },
    rowIcon: {
      width: 20,
    },
    actionText: {
      flex: 1,
      gap: 2,
    },
    actionTitle: {
      color: theme.text,
      fontSize: 15,
      fontWeight: "500",
    },
    actionSubtitle: {
      color: theme.textMuted,
      fontSize: 13,
    },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    sectionTitle: {
      color: theme.text,
      fontSize: 17,
      fontWeight: "600",
      marginTop: 8,
    },
    link: {
      color: theme.link,
      fontSize: 14,
      fontWeight: "500",
      marginTop: 8,
    },
    metricsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 12,
    },
    metricCard: {
      ...card,
      flexGrow: 1,
      flexBasis: "45%",
      padding: 16,
      gap: 4,
    },
    metricValue: {
      color: theme.text,
      fontSize: 24,
      lineHeight: 28,
      fontWeight: "500",
      fontVariant: ["tabular-nums"],
    },
    metricLabel: {
      color: theme.textMuted,
      fontSize: 13,
    },
    reportRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    reportBody: {
      flex: 1,
      gap: 2,
    },
    reportTopRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
    },
    reportTitle: {
      flex: 1,
      color: theme.text,
      fontSize: 15,
      fontWeight: "500",
    },
    identityRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    residentLink: {
      color: theme.link,
      fontSize: 13,
      fontWeight: "500",
    },
    reportMeta: {
      color: theme.textMuted,
      fontSize: 13,
    },
    empty: {
      color: theme.textMuted,
      fontSize: 14,
      padding: 16,
    },
  });
}
