import React, { useMemo } from 'react';
import { View, FlatList, StyleSheet, useWindowDimensions } from 'react-native';
import StatisticWidget from './widgets/StatisticWidget';
import theme from '../styles/theme';

// Decide how many columns to show based on available width.
// Tweak breakpoints/minCardWidth if your cards feel cramped.
const getColumnsFromWidth = (width) => {
  const minCardWidth = 320; // desired card width including padding/gap
  const maxCols = Math.floor(width / minCardWidth);
  // phone: 1, small tablet: 2, larger: 3+
  return Math.max(1, Math.min(maxCols || 1, 4));
};

const ResponsiveGrid = ({ items = [], contentContainerStyle }) => {
  const { width } = useWindowDimensions();

  const numColumns = useMemo(() => getColumnsFromWidth(width), [width]);
  const gap = theme.spacing.md;

  const renderItem = ({ item }) => (
    <View style={[styles.cardWrapper, { width: `${100 / numColumns}%`, padding: gap / 2 }]}>
      <StatisticWidget
        title={item.title}
        value={item.value}
        subtitle={item.subtitle}
        trend={item.trend}
        trendColor={item.trendColor}
        iconName={item.iconName}
        iconSet={item.iconSet || 'MaterialIcons'}
        iconColor={item.iconColor}
      />
    </View>
  );

  return (
    <FlatList
      data={items}
      key={numColumns}              // forces proper reflow when column count changes
      keyExtractor={(it, idx) => (it.id ? String(it.id) : `row-${idx}`)}
      renderItem={renderItem}
      numColumns={numColumns}
      contentContainerStyle={[
        { padding: gap, paddingBottom: gap * 2 },
        contentContainerStyle,
      ]}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    // Each child gets padding (gap/2 on each side) to create gutters between cards
  },
});

export default ResponsiveGrid;
