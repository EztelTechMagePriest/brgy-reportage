import { Text, View } from "react-native";
import { STATUS_COLORS } from "../../constants/appConstants";
import { useApp } from "../../storage/AppProvider";
import { createStatusBadgeStyles } from "../../styles/common/StatusBadge.styles";

// Signature: a status is always a colored dot plus plain text, never a filled pill.
export default function StatusBadge({ status }) {
  const { theme } = useApp();
  const styles = createStatusBadgeStyles(theme);

  return (
    <View style={styles.badge}>
      <View style={[styles.dot, { backgroundColor: STATUS_COLORS[status] || theme.textSoft }]} />
      <Text style={styles.text}>{status}</Text>
    </View>
  );
}
