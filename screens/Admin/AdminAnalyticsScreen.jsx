import { useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import AppHeader from "../../components/common/AppHeader";
import ScreenContainer from "../../components/common/ScreenContainer";
import { INCIDENT_TYPES, PUROK_OPTIONS, REPORT_STATUSES, STATUS_COLORS } from "../../constants/appConstants";
import { useApp } from "../../storage/AppProvider";
import { formatDate, formatTime } from "../../utils/dateUtils";

const PERIOD_FILTERS = [
  { label: "This week", value: "week" },
  { label: "This month", value: "month" },
  { label: "This year", value: "year" },
];

const SUMMARY_CARDS = [
  { key: "week", title: "This week", compareLabel: "last week" },
  { key: "month", title: "This month", compareLabel: "last month" },
  { key: "year", title: "This year", compareLabel: "last year" },
];

function getSafeDate(value) {
  const nextDate = new Date(value);
  return Number.isNaN(nextDate.getTime()) ? null : nextDate;
}

function startOfDay(date) {
  const nextDate = new Date(date);
  nextDate.setHours(0, 0, 0, 0);
  return nextDate;
}

function endOfDay(date) {
  const nextDate = new Date(date);
  nextDate.setHours(23, 59, 59, 999);
  return nextDate;
}

function startOfWeek(date) {
  const nextDate = startOfDay(date);
  const day = nextDate.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  nextDate.setDate(nextDate.getDate() + diff);
  return nextDate;
}

function endOfWeek(date) {
  const nextDate = startOfWeek(date);
  nextDate.setDate(nextDate.getDate() + 6);
  return endOfDay(nextDate);
}

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function endOfMonth(date) {
  return endOfDay(new Date(date.getFullYear(), date.getMonth() + 1, 0));
}

function startOfYear(date) {
  return new Date(date.getFullYear(), 0, 1);
}

function endOfYear(date) {
  return endOfDay(new Date(date.getFullYear(), 11, 31));
}

function addDays(date, amount) {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + amount);
  return nextDate;
}

function addMonths(date, amount) {
  const nextDate = new Date(date);
  nextDate.setMonth(nextDate.getMonth() + amount);
  return nextDate;
}

function addYears(date, amount) {
  const nextDate = new Date(date);
  nextDate.setFullYear(nextDate.getFullYear() + amount);
  return nextDate;
}

function isBetween(date, start, end) {
  return date >= start && date <= end;
}

function countReportsInRange(reports, start, end) {
  return reports.reduce((count, report) => {
    const date = getSafeDate(report.createdAt);
    return date && isBetween(date, start, end) ? count + 1 : count;
  }, 0);
}

function formatTrend(current, previous, theme) {
  const delta = current - previous;

  if (delta === 0) {
    return { text: "Same", color: theme.textSoft };
  }

  return {
    text: delta > 0 ? `+${delta}` : `${delta}`,
    color: delta > 0 ? theme.success : theme.danger,
  };
}

function getPeriodComparisons(reports) {
  const now = new Date();
  const currentWeekStart = startOfWeek(now);
  const currentWeekEnd = endOfWeek(now);
  const previousWeekStart = addDays(currentWeekStart, -7);
  const previousWeekEnd = endOfDay(addDays(currentWeekStart, -1));

  const currentMonthStart = startOfMonth(now);
  const currentMonthEnd = endOfMonth(now);
  const previousMonthDate = addMonths(currentMonthStart, -1);
  const previousMonthStart = startOfMonth(previousMonthDate);
  const previousMonthEnd = endOfMonth(previousMonthDate);

  const currentYearStart = startOfYear(now);
  const currentYearEnd = endOfYear(now);
  const previousYearDate = addYears(currentYearStart, -1);
  const previousYearStart = startOfYear(previousYearDate);
  const previousYearEnd = endOfYear(previousYearDate);

  return {
    week: {
      current: countReportsInRange(reports, currentWeekStart, currentWeekEnd),
      previous: countReportsInRange(reports, previousWeekStart, previousWeekEnd),
    },
    month: {
      current: countReportsInRange(reports, currentMonthStart, currentMonthEnd),
      previous: countReportsInRange(reports, previousMonthStart, previousMonthEnd),
    },
    year: {
      current: countReportsInRange(reports, currentYearStart, currentYearEnd),
      previous: countReportsInRange(reports, previousYearStart, previousYearEnd),
    },
  };
}

function buildTimelineData(reports, filter) {
  const now = new Date();

  if (filter === "week") {
    const start = startOfWeek(now);
    const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    return labels.map((label, index) => {
      const date = addDays(start, index);
      return {
        label,
        shortLabel: label,
        value: countReportsInRange(reports, startOfDay(date), endOfDay(date)),
      };
    });
  }

  if (filter === "month") {
    const start = startOfMonth(now);
    const totalDays = endOfMonth(now).getDate();
    const bucketSize = totalDays > 21 ? 5 : 3;
    const buckets = [];

    for (let day = 1; day <= totalDays; day += bucketSize) {
      const bucketStart = new Date(start.getFullYear(), start.getMonth(), day);
      const bucketEnd = new Date(start.getFullYear(), start.getMonth(), Math.min(day + bucketSize - 1, totalDays));
      buckets.push({
        label: `${day}-${Math.min(day + bucketSize - 1, totalDays)}`,
        shortLabel: `${day}`,
        value: countReportsInRange(reports, startOfDay(bucketStart), endOfDay(bucketEnd)),
      });
    }

    return buckets;
  }

  return Array.from({ length: 12 }, (_, index) => {
    const monthDate = new Date(now.getFullYear(), index, 1);
    return {
      label: monthDate.toLocaleDateString("en-PH", { month: "short" }),
      shortLabel: monthDate.toLocaleDateString("en-PH", { month: "short" }),
      value: countReportsInRange(reports, startOfMonth(monthDate), endOfMonth(monthDate)),
    };
  });
}

function buildStatusCounts(reports) {
  return REPORT_STATUSES.map((status) => ({
    label: status,
    value: reports.filter((report) => report.status === status).length,
    color: STATUS_COLORS[status],
  }));
}

function buildPurokCounts(reports) {
  return PUROK_OPTIONS.map((purok) => ({
    label: purok,
    value: reports.filter((report) => report.purok === purok).length,
  }));
}

function buildIncidentCounts(reports) {
  const lookup = new Map();

  INCIDENT_TYPES.forEach((type) => lookup.set(type, 0));
  reports.forEach((report) => {
    const key = report.incidentType || "Other";
    lookup.set(key, (lookup.get(key) || 0) + 1);
  });

  return [...lookup.entries()]
    .map(([label, value]) => ({ label, value }))
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
}

function getIncidentIcon(label) {
  const value = String(label || "").toLowerCase();

  if (value.includes("streetlight")) return "bulb-outline";
  if (value.includes("noise") || value.includes("disturbance")) return "volume-high-outline";
  if (value.includes("trash") || value.includes("garbage")) return "trash-outline";
  if (value.includes("road")) return "construct-outline";
  if (value.includes("drainage")) return "git-network-outline";
  if (value.includes("water") || value.includes("flood")) return "water-outline";
  if (value.includes("parking")) return "car-outline";
  return "document-text-outline";
}

function StatCard({ item, styles, theme }) {
  const trend = formatTrend(item.current, item.previous, theme);

  return (
    <View style={styles.statCard}>
      <Text style={styles.statTitle}>{item.title}</Text>
      <Text style={styles.statValue}>{item.current}</Text>
      <Text style={styles.statTrendMuted}>
        <Text style={{ color: trend.color }}>{trend.text}</Text> vs {item.compareLabel}
      </Text>
    </View>
  );
}

function FilterDropdown({ value, onChange, styles, theme }) {
  const [open, setOpen] = useState(false);
  const selected = PERIOD_FILTERS.find((item) => item.value === value);

  return (
    <>
      <Pressable style={styles.filterButton} onPress={() => setOpen(true)}>
        <Ionicons name="calendar-outline" size={16} color={theme.textMuted} />
        <Text style={styles.filterButtonText}>{selected?.label || "Select period"}</Text>
        <Ionicons name="chevron-down" size={16} color={theme.textMuted} />
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.modalSheet} onPress={() => null}>
            <Text style={styles.modalTitle}>Reports over time</Text>
            {PERIOD_FILTERS.map((item) => {
              const active = item.value === value;
              return (
                <Pressable
                  key={item.value}
                  style={[styles.modalOption, active ? styles.modalOptionActive : null]}
                  onPress={() => {
                    onChange(item.value);
                    setOpen(false);
                  }}
                >
                  <Text style={[styles.modalOptionText, active ? styles.modalOptionTextActive : null]}>{item.label}</Text>
                  {active ? <Ionicons name="checkmark" size={18} color={theme.primary} /> : null}
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

function LineChart({ data, styles }) {
  const [chartWidth, setChartWidth] = useState(0);
  const chartHeight = 172;
  const chartPadding = 14;
  const maxValue = Math.max(...data.map((item) => item.value), 1);
  const usableHeight = chartHeight - chartPadding * 2;
  const usableWidth = Math.max(chartWidth - chartPadding * 2, 0);
  const stepX = data.length > 1 ? usableWidth / (data.length - 1) : 0;
  // Middle tick only when it is a whole number, so its label matches its position
  const tickValues = maxValue % 2 === 0 ? [maxValue, maxValue / 2, 0] : [maxValue, 0];

  const points = data.map((item, index) => {
    const x = chartPadding + stepX * index;
    const y = chartPadding + usableHeight - (item.value / maxValue) * usableHeight;
    return { ...item, x, y };
  });

  return (
    <View style={styles.lineChartBlock}>
      <View style={styles.lineScaleColumn}>
        {tickValues.map((tick, index) => (
          <Text key={`${tick}-${index}`} style={styles.scaleText}>
            {tick}
          </Text>
        ))}
      </View>

      <View style={styles.lineChartMain}>
        <View style={styles.lineChartShell}>
          <View style={styles.lineChartGrid}>
            {[0, 1, 2, 3].map((item) => (
              <View key={item} style={styles.lineChartGridLine} />
            ))}
          </View>

          <View
            style={styles.lineChartCanvas}
            onLayout={(event) => {
              setChartWidth(event.nativeEvent.layout.width);
            }}
          >
            {points.map((point, index) => {
              if (index === 0) {
                return null;
              }

              const previous = points[index - 1];
              const dx = point.x - previous.x;
              const dy = point.y - previous.y;
              const length = Math.sqrt(dx * dx + dy * dy);
              const angle = `${Math.atan2(dy, dx)}rad`;

              return (
                <View
                  key={`segment-${point.label}-${index}`}
                  style={[
                    styles.lineSegment,
                    {
                      width: length,
                      left: previous.x + dx / 2 - length / 2,
                      top: previous.y + dy / 2 - 1.5,
                      transform: [{ rotate: angle }],
                    },
                  ]}
                />
              );
            })}

            {points.map((point, index) => (
              <View key={`point-${point.label}-${index}`}>
                <View style={[styles.linePoint, { left: point.x - 4, top: point.y - 4 }]} />
              </View>
            ))}
          </View>
        </View>

        <View style={styles.lineChartLabels}>
          {data.map((item, index) => {
            const step = data.length <= 7 ? 1 : Math.ceil(data.length / 5);
            const shouldShow = index === 0 || index === data.length - 1 || index % step === 0;
            return (
              <Text key={`${item.label}-${index}`} style={styles.lineChartLabel}>
                {shouldShow ? item.shortLabel : " "}
              </Text>
            );
          })}
        </View>
      </View>
    </View>
  );
}

function StatusShareBar({ items, total, styles }) {
  return (
    <View style={styles.shareBar}>
      {items
        .filter((item) => item.value > 0)
        .map((item) => (
          <View key={item.label} style={{ flex: item.value / Math.max(total, 1), backgroundColor: item.color }} />
        ))}
    </View>
  );
}

function ReportDetailsModal({ visible, title, subtitle, reports, theme, styles, onClose, onOpenAll }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable style={styles.modalSheetLarge} onPress={() => null}>
          <View style={styles.detailHeader}>
            <View style={styles.detailHeaderCopy}>
              <Text style={styles.modalTitle}>{title}</Text>
              <Text style={styles.detailSubtitle}>{subtitle}</Text>
            </View>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={20} color={theme.textMuted} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.detailList}>
            {reports.length ? (
              reports.map((report) => (
                <View key={report.id} style={styles.detailCard}>
                  <View style={styles.detailCardHeader}>
                    <Text style={styles.detailCardTitle}>{report.incidentType}</Text>
                    <Text style={[styles.detailCardStatus, { color: STATUS_COLORS[report.status] || theme.textMuted }]}>{report.status}</Text>
                  </View>
                  <Text style={styles.detailCardMeta}>
                    {report.residentName || "Unknown resident"} • {report.purok}
                  </Text>
                  <Text style={styles.detailCardMeta}>
                    {formatDate(report.createdAt)} • {formatTime(report.createdAt)}
                  </Text>
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="document-text-outline" size={28} color={theme.textSoft} />
                <Text style={styles.emptyStateText}>No matching reports</Text>
              </View>
            )}
          </ScrollView>

          <Pressable style={styles.secondaryAction} onPress={onOpenAll}>
            <Text style={styles.secondaryActionText}>Open all reports</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function IncidentRankingsModal({ visible, items, totalReports, styles, theme, onClose }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable style={styles.modalSheetLarge} onPress={() => null}>
          <View style={styles.detailHeader}>
            <View style={styles.detailHeaderCopy}>
              <Text style={styles.modalTitle}>Incident rankings</Text>
              <Text style={styles.detailSubtitle}>Full ranked list of incident types from live report data</Text>
            </View>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={20} color={theme.textMuted} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.incidentList}>
            {items.map((item) => {
              const percentage = totalReports > 0 ? Math.round((item.value / totalReports) * 100) : 0;
              const icon = getIncidentIcon(item.label);

              return (
                <View key={item.label} style={styles.incidentRow}>
                  <View style={[styles.incidentIconWrap, { backgroundColor: `${icon.color}18` }]}>
                    <Ionicons name={icon.name} size={22} color={icon.color} />
                  </View>
                  <View style={styles.incidentCopy}>
                    <View style={styles.incidentMetaRow}>
                      <Text style={styles.incidentLabel}>{item.label}</Text>
                      <Text style={styles.incidentValue}>
                        {item.value} ({percentage}%)
                      </Text>
                    </View>
                    <View style={styles.incidentTrack}>
                      <View style={[styles.incidentFill, { width: `${percentage}%` }]} />
                    </View>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export default function AdminAnalyticsScreen({ navigation }) {
  const { reports, theme } = useApp();
  const [timeFilter, setTimeFilter] = useState("month");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedPurok, setSelectedPurok] = useState("");
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [purokModalOpen, setPurokModalOpen] = useState(false);
  const [incidentModalOpen, setIncidentModalOpen] = useState(false);
  const styles = createStyles(theme);

  const periodComparisons = useMemo(() => getPeriodComparisons(reports), [reports]);
  const summaryCards = useMemo(
    () =>
      SUMMARY_CARDS.map((item) => ({
        ...item,
        current: periodComparisons[item.key].current,
        previous: periodComparisons[item.key].previous,
      })),
    [periodComparisons]
  );
  const timelineData = useMemo(() => buildTimelineData(reports, timeFilter), [reports, timeFilter]);
  const statusCounts = useMemo(() => buildStatusCounts(reports), [reports]);
  const purokCounts = useMemo(() => buildPurokCounts(reports), [reports]);
  const incidentCounts = useMemo(() => buildIncidentCounts(reports), [reports]);
  const totalReports = reports.length;
  const maxStatus = Math.max(...statusCounts.map((item) => item.value), 1);
  const maxPurok = Math.max(...purokCounts.map((item) => item.value), 1);
  const dominantStatus = statusCounts.reduce((best, item) => (item.value > best.value ? item : best), statusCounts[0]);
  const dominantPurok = purokCounts.reduce((best, item) => (item.value > best.value ? item : best), purokCounts[0]);
  const topIncidents = incidentCounts.slice(0, 5);

  const activeStatus = selectedStatus || (dominantStatus?.value > 0 ? dominantStatus.label : REPORT_STATUSES[0]);
  const activePurok = selectedPurok || (dominantPurok?.value > 0 ? dominantPurok.label : PUROK_OPTIONS[0]);

  const filteredStatusReports = useMemo(
    () => reports.filter((report) => report.status === activeStatus),
    [activeStatus, reports]
  );
  const filteredPurokReports = useMemo(
    () => reports.filter((report) => report.purok === activePurok),
    [activePurok, reports]
  );

  const openAllReports = () => {
    navigation.navigate("AdminReports");
  };

  return (
    <ScreenContainer>
      <AppHeader title="Analytics" variant="toolbar" />

      <View style={styles.screen}>
        <View style={styles.statsGrid}>
          {summaryCards.map((item) => (
            <View key={item.key} style={styles.statCardWrap}>
              <StatCard item={item} styles={styles} theme={theme} />
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Summary</Text>
          <Text style={styles.summaryText}>
            {totalReports} {totalReports === 1 ? "report" : "reports"} on record: {periodComparisons.week.current} this week,{" "}
            {periodComparisons.month.current} this month and {periodComparisons.year.current} this year.
          </Text>

          <View style={styles.summaryHighlightRow}>
            <View style={styles.summaryHighlight}>
              <Text style={styles.summaryHighlightLabel}>Highest status volume</Text>
              <Text style={styles.summaryHighlightValue}>
                {dominantStatus.label}: {dominantStatus.value}
              </Text>
            </View>
            <View style={styles.summaryHighlight}>
              <Text style={styles.summaryHighlightLabel}>Most active purok</Text>
              <Text style={styles.summaryHighlightValue}>
                {dominantPurok.label}: {dominantPurok.value}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderCopy}>
              <Text style={styles.sectionTitle}>Reports over time</Text>
              <Text style={styles.sectionCaption}>Live counts grouped by the selected reporting period</Text>
            </View>
            <FilterDropdown value={timeFilter} onChange={setTimeFilter} styles={styles} theme={theme} />
          </View>
          <LineChart data={timelineData} styles={styles} />
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderCopy}>
              <Text style={styles.sectionTitle}>Reports by status</Text>
              <Text style={styles.sectionCaption}>Current report distribution by workflow stage</Text>
            </View>
            <Pressable
              style={styles.detailAction}
              onPress={() => {
                setSelectedStatus(activeStatus);
                setStatusModalOpen(true);
              }}
            >
              <Text style={styles.detailActionText}>View details</Text>
              <Ionicons name="chevron-forward" size={16} color={theme.primary} />
            </Pressable>
          </View>

          <View style={styles.statusContent}>
            <StatusShareBar items={statusCounts} total={totalReports} styles={styles} />

            <View style={styles.statusList}>
              {statusCounts.map((item) => {
                const active = item.label === activeStatus;

                return (
                  <Pressable key={item.label} style={[styles.statusRow, active ? styles.activeRow : null]} onPress={() => setSelectedStatus(item.label)}>
                    <View style={styles.statusLabelWrap}>
                      <View style={[styles.statusDot, { backgroundColor: item.color }]} />
                      <Text style={styles.statusLabel}>{item.label}</Text>
                    </View>
                    <View style={styles.statusBarTrack}>
                      <View style={[styles.statusBarFill, { width: `${(item.value / maxStatus) * 100}%`, backgroundColor: item.color }]} />
                    </View>
                    <Text style={styles.statusValue}>{item.value}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderCopy}>
              <Text style={styles.sectionTitle}>Reports by purok</Text>
              <Text style={styles.sectionCaption}>Area activity broken down across all barangay puroks</Text>
            </View>
            <Pressable
              style={styles.detailAction}
              onPress={() => {
                setSelectedPurok(activePurok);
                setPurokModalOpen(true);
              }}
            >
              <Text style={styles.detailActionText}>View details</Text>
              <Ionicons name="chevron-forward" size={16} color={theme.primary} />
            </Pressable>
          </View>

          <View style={styles.purokGrid}>
            {purokCounts.map((item) => {
              const active = item.label === activePurok;

              return (
                <Pressable key={item.label} style={[styles.purokCard, active ? styles.activePurokCard : null]} onPress={() => setSelectedPurok(item.label)}>
                  <View style={styles.purokRow}>
                    <Text style={styles.purokLabel}>{item.label}</Text>
                    <Text style={styles.purokValue}>{item.value}</Text>
                  </View>
                  <View style={styles.purokTrack}>
                    <View style={[styles.purokFill, { width: `${(item.value / maxPurok) * 100}%` }]} />
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderCopy}>
              <Text style={styles.sectionTitle}>Top incident types</Text>
              <Text style={styles.sectionCaption}>Most common incident categories based on submitted reports</Text>
            </View>
            <Pressable style={styles.detailAction} onPress={() => setIncidentModalOpen(true)}>
              <Text style={styles.detailActionText}>View details</Text>
              <Ionicons name="chevron-forward" size={16} color={theme.primary} />
            </Pressable>
          </View>

          {topIncidents.length ? (
            <View style={styles.incidentList}>
              {topIncidents.map((item) => {
                const percentage = totalReports > 0 ? Math.round((item.value / totalReports) * 100) : 0;

                return (
                  <View key={item.label} style={styles.incidentRow}>
                    <Ionicons name={getIncidentIcon(item.label)} size={18} color={theme.textSoft} style={styles.incidentIcon} />
                    <View style={styles.incidentCopy}>
                      <View style={styles.incidentMetaRow}>
                        <Text style={styles.incidentLabel}>{item.label}</Text>
                        <Text style={styles.incidentValue}>
                          {item.value} ({percentage}%)
                        </Text>
                      </View>
                      <View style={styles.incidentTrack}>
                        <View style={[styles.incidentFill, { width: `${percentage}%` }]} />
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="analytics-outline" size={28} color={theme.textSoft} />
              <Text style={styles.emptyStateText}>No report data yet</Text>
            </View>
          )}
        </View>
      </View>

      <ReportDetailsModal
        visible={statusModalOpen}
        title={`Status: ${activeStatus}`}
        subtitle="Live filtered list based on the selected status"
        reports={filteredStatusReports}
        theme={theme}
        styles={styles}
        onClose={() => setStatusModalOpen(false)}
        onOpenAll={openAllReports}
      />

      <ReportDetailsModal
        visible={purokModalOpen}
        title={activePurok}
        subtitle="Live filtered list based on the selected purok"
        reports={filteredPurokReports}
        theme={theme}
        styles={styles}
        onClose={() => setPurokModalOpen(false)}
        onOpenAll={openAllReports}
      />

      <IncidentRankingsModal
        visible={incidentModalOpen}
        items={incidentCounts}
        totalReports={totalReports}
        styles={styles}
        theme={theme}
        onClose={() => setIncidentModalOpen(false)}
      />
    </ScreenContainer>
  );
}

function createStyles(theme) {
  return StyleSheet.create({
    screen: {
      gap: 16,
    },
    card: {
      backgroundColor: theme.surface,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 16,
      gap: 16,
    },
    statsGrid: {
      flexDirection: "row",
      gap: 10,
    },
    statCardWrap: {
      flex: 1,
    },
    statCard: {
      backgroundColor: theme.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 12,
      gap: 4,
      flexGrow: 1,
    },
    statValue: {
      color: theme.text,
      fontSize: 28,
      fontWeight: "500",
      lineHeight: 32,
      fontVariant: ["tabular-nums"],
    },
    statTitle: {
      color: theme.textMuted,
      fontSize: 13,
      lineHeight: 18,
    },
    statTrendMuted: {
      color: theme.textSoft,
      fontSize: 12,
      fontWeight: "500",
      lineHeight: 16,
    },
    sectionTitle: {
      color: theme.text,
      fontSize: 17,
      fontWeight: "600",
      lineHeight: 22,
    },
    sectionCaption: {
      color: theme.textSoft,
      fontSize: 13,
      lineHeight: 18,
      marginTop: 4,
    },
    cardHeader: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 12,
    },
    cardHeaderCopy: {
      flex: 1,
      minWidth: 0,
    },
    summaryText: {
      color: theme.textMuted,
      fontSize: 14,
      lineHeight: 22,
    },
    summaryHighlightRow: {
      flexDirection: "row",
      gap: 10,
    },
    summaryHighlight: {
      flex: 1,
      borderRadius: 8,
      backgroundColor: theme.inputBackground,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 12,
      gap: 4,
    },
    summaryHighlightLabel: {
      color: theme.textSoft,
      fontSize: 10,
      fontWeight: "600",

      lineHeight: 13,
    },
    summaryHighlightValue: {
      color: theme.text,
      fontSize: 14,
      fontWeight: "600",
      lineHeight: 18,
    },
    filterButton: {
      minHeight: 38,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.inputBackground,
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingHorizontal: 12,
    },
    filterButtonText: {
      color: theme.text,
      fontSize: 13,
      fontWeight: "600",
    },
    lineChartBlock: {
      flexDirection: "row",
      alignItems: "stretch",
      gap: 10,
    },
    lineScaleColumn: {
      width: 18,
      justifyContent: "space-between",
      paddingVertical: 8,
    },
    scaleText: {
      color: theme.textSoft,
      fontSize: 11,
      fontWeight: "500",
      textAlign: "center",
    },
    lineChartMain: {
      flex: 1,
      gap: 8,
    },
    lineChartShell: {
      height: 172,
      borderRadius: 8,
      overflow: "hidden",
      backgroundColor: theme.inputBackground,
      borderWidth: 1,
      borderColor: theme.border,
      paddingVertical: 8,
    },
    lineChartGrid: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: "space-between",
      paddingVertical: 12,
    },
    lineChartGridLine: {
      borderTopWidth: 1,
      borderColor: theme.border,
      opacity: 0.75,
    },
    lineChartCanvas: {
      flex: 1,
      position: "relative",
    },
    lineSegment: {
      position: "absolute",
      height: 2,
      borderRadius: 999,
      backgroundColor: theme.primary,
    },
    linePoint: {
      position: "absolute",
      width: 8,
      height: 8,
      borderRadius: 999,
      backgroundColor: theme.primary,
      borderWidth: 2,
      borderColor: theme.surface,
    },
    lineChartLabels: {
      flexDirection: "row",
      gap: 2,
    },
    lineChartLabel: {
      flex: 1,
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: "500",
      textAlign: "center",
    },
    detailAction: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      paddingTop: 2,
    },
    detailActionText: {
      color: theme.primary,
      fontSize: 14,
      fontWeight: "600",
    },
    statusContent: {
      gap: 16,
    },
    shareBar: {
      flexDirection: "row",
      height: 12,
      borderRadius: 6,
      overflow: "hidden",
      backgroundColor: theme.surfaceMuted,
      gap: 2,
    },
    statusList: {
      flex: 1,
      gap: 10,
    },
    statusRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      minHeight: 34,
      borderRadius: 8,
      paddingHorizontal: 6,
    },
    activeRow: {
      backgroundColor: theme.inputBackground,
    },
    statusLabelWrap: {
      width: 126,
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    statusDot: {
      width: 12,
      height: 12,
      borderRadius: 999,
    },
    statusLabel: {
      color: theme.textMuted,
      fontSize: 14,
      fontWeight: "500",
      flexShrink: 1,
    },
    statusBarTrack: {
      flex: 1,
      height: 12,
      borderRadius: 999,
      backgroundColor: theme.surfaceSoft,
      overflow: "hidden",
    },
    statusBarFill: {
      height: "100%",
      borderRadius: 999,
    },
    statusValue: {
      width: 18,
      color: theme.text,
      fontSize: 14,
      fontWeight: "600",
      textAlign: "right",
    },
    purokGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      rowGap: 12,
    },
    purokCard: {
      width: "48.4%",
      borderRadius: 8,
      padding: 10,
      gap: 8,
    },
    activePurokCard: {
      backgroundColor: theme.inputBackground,
    },
    purokRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
    },
    purokLabel: {
      color: theme.textMuted,
      fontSize: 14,
      fontWeight: "500",
      flex: 1,
    },
    purokValue: {
      color: theme.text,
      fontSize: 14,
      fontWeight: "600",
    },
    purokTrack: {
      height: 12,
      borderRadius: 999,
      backgroundColor: theme.surfaceSoft,
      overflow: "hidden",
    },
    purokFill: {
      height: "100%",
      borderRadius: 999,
      backgroundColor: theme.primary,
    },
    incidentList: {
      gap: 14,
    },
    incidentRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    incidentIcon: {
      width: 20,
    },
    incidentCopy: {
      flex: 1,
      gap: 8,
    },
    incidentMetaRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
    },
    incidentLabel: {
      color: theme.text,
      fontSize: 15,
      fontWeight: "600",
      flex: 1,
      lineHeight: 20,
    },
    incidentValue: {
      color: theme.textMuted,
      fontSize: 14,
      fontWeight: "500",
    },
    incidentTrack: {
      height: 12,
      borderRadius: 999,
      backgroundColor: theme.surfaceSoft,
      overflow: "hidden",
    },
    incidentFill: {
      height: "100%",
      borderRadius: 999,
      backgroundColor: theme.primary,
    },
    modalBackdrop: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      padding: 18,
    },
    modalSheet: {
      backgroundColor: theme.surface,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 16,
      gap: 10,
      width: "100%",
      maxWidth: 420,
    },
    modalSheetLarge: {
      maxHeight: "82%",
      width: "100%",
      maxWidth: 420,
      backgroundColor: theme.surface,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 16,
      gap: 14,
    },
    modalTitle: {
      color: theme.text,
      fontSize: 16,
      fontWeight: "600",
      lineHeight: 20,
    },
    modalOption: {
      minHeight: 50,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.inputBackground,
      paddingHorizontal: 14,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    modalOptionActive: {
      borderColor: theme.primary,
      backgroundColor: theme.primarySoft,
    },
    modalOptionText: {
      color: theme.text,
      fontSize: 14,
      fontWeight: "600",
    },
    modalOptionTextActive: {
      color: theme.primary,
    },
    detailHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 12,
      alignItems: "flex-start",
    },
    detailHeaderCopy: {
      flex: 1,
      gap: 4,
    },
    detailSubtitle: {
      color: theme.textSoft,
      fontSize: 13,
      lineHeight: 18,
    },
    detailList: {
      gap: 10,
    },
    detailCard: {
      borderRadius: 18,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.inputBackground,
      padding: 14,
      gap: 6,
    },
    detailCardHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
    },
    detailCardTitle: {
      color: theme.text,
      fontSize: 15,
      fontWeight: "600",
      flex: 1,
      lineHeight: 20,
    },
    detailCardStatus: {
      fontSize: 13,
      fontWeight: "600",
    },
    detailCardMeta: {
      color: theme.textMuted,
      fontSize: 13,
      lineHeight: 18,
    },
    secondaryAction: {
      minHeight: 48,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.inputBackground,
      alignItems: "center",
      justifyContent: "center",
    },
    secondaryActionText: {
      color: theme.primary,
      fontSize: 14,
      fontWeight: "600",
    },
    emptyState: {
      minHeight: 120,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.border,
      backgroundColor: theme.inputBackground,
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      padding: 16,
    },
    emptyStateText: {
      color: theme.textMuted,
      fontSize: 14,
      fontWeight: "500",
      textAlign: "center",
      lineHeight: 20,
    },
  });
}
