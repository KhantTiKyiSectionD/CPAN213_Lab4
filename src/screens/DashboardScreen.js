import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import Orientation from 'react-native-orientation-locker';
import DashboardHeader from '../components/DashboardHeader';
import ResponsiveGrid from '../components/ResponsiveGrid';
import theme from '../styles/theme';

const makeItems = () => ([
  {
    id: 'sales',
    title: 'Total Sales',
    value: '$25.2K',
    subtitle: 'This month',
    trend: '+12%',
    trendColor: theme.colors.success,
    iconName: 'trending-up',
    iconSet: 'Feather',
    iconColor: theme.colors.primary,
  },
  {
    id: 'users',
    title: 'New Users',
    value: '1,234',
    subtitle: 'This week',
    trend: '+8%',
    trendColor: theme.colors.success,
    iconName: 'people',
    iconSet: 'Ionicons',
    iconColor: theme.colors.info,
  },
  {
    id: 'orders',
    title: 'Orders',
    value: '456',
    subtitle: 'Today',
    trend: '-3%',
    trendColor: theme.colors.danger,
    iconName: 'shopping-cart',
    iconSet: 'Feather',
    iconColor: theme.colors.secondary,
  },
  {
    id: 'revenue',
    title: 'Revenue',
    value: '$12.3K',
    subtitle: 'QTD',
    trend: '+5%',
    trendColor: theme.colors.success,
    iconName: 'attach-money',
    iconSet: 'MaterialIcons',
    iconColor: theme.colors.accent,
  },
]);

const DashboardScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [items, setItems] = useState(makeItems());

  // You can read orientation purely from dimensions; this auto-updates on rotate.
  const { width, height } = useWindowDimensions();
  const orientation = width > height ? 'landscape' : 'portrait';

  // (Optional) If your lab requires using react-native-orientation-locker, keep this
  // with correct add/remove pairing (NO subscription.remove()).
  useEffect(() => {
    const handle = (o) => {
      // console.log('device orientation:', o);
      // You can react to 'PORTRAIT' | 'LANDSCAPE-LEFT' etc if needed.
    };
    Orientation.addDeviceOrientationListener(handle);
    return () => {
      Orientation.removeDeviceOrientationListener(handle);
    };
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Fake refresh: shuffle numbers slightly
    setTimeout(() => {
      setItems((prev) =>
        prev.map((it) => {
          if (it.id === 'orders') return { ...it, value: String(430 + Math.floor(Math.random() * 60)) };
          if (it.id === 'sales') return { ...it, value: `$${(24.5 + Math.random() * 2).toFixed(1)}K` };
          return it;
        })
      );
      setRefreshing(false);
    }, 800);
  }, []);

  // If you want spacing to adapt by orientation (optional)
  const containerStyle = useMemo(
    () => [styles.container, orientation === 'landscape' && styles.containerLandscape],
    [orientation]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={containerStyle}>
        <DashboardHeader title="Dashboard" />
        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />
          }
          contentContainerStyle={{ paddingBottom: theme.spacing.lg }}
          showsVerticalScrollIndicator={false}
        >
          <ResponsiveGrid items={items} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.colors.background || '#f4f6f8' },
  container: { flex: 1, backgroundColor: theme.colors.background || '#f4f6f8' },
  containerLandscape: {
    // optional tweaks when landscape
    paddingTop: theme.spacing.xs,
  },
});

export default DashboardScreen;
