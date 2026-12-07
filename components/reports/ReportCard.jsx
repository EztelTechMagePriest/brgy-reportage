import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { useApp } from "../../storage/AppProvider";
import { formatDate, formatTime } from "../../utils/dateUtils";
import StatusBadge from "../common/StatusBadge";
import { createReportCardStyles } from "../../styles/reports/ReportCard.styles";

export default function ReportCard({ report, onPress, footer }) {
  const { theme } = useApp();
  const styles = createReportCardStyles(theme);
  const byline = [report.residentName, report.purok].filter(Boolean).join(" · ");

  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.cardPressed]} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.titleGroup}>
          <Text style={styles.title}>{report.incidentType}</Text>
          {byline ? <Text style={styles.meta}>{byline}</Text> : null}
        </View>
        <StatusBadge status={report.status} />
      </View>

      <Text style={styles.description}>{report.description}</Text>

      <View style={styles.locationRow}>
        <Ionicons name="location-outline" size={16} color={theme.textSoft} />
        <Text style={styles.location} numberOfLines={1}>
          {report.location?.address || "Location unavailable"}
        </Text>
        <Text style={styles.time}>
          {formatDate(report.createdAt)}, {formatTime(report.createdAt)}
        </Text>
      </View>

      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </Pressable>
  );
}
