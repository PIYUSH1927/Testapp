import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Text, Dimensions} from 'react-native';

const {width} = Dimensions.get('window');

const RandomGraph = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    generateRandomData();
  }, []);

  const generateRandomData = () => {
    const newData = [];
    for (let i = 1; i <= 12; i++) {
      newData.push({
        month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i-1],
        value: Math.floor(Math.random() * 100) + 10,
      });
    }
    setData(newData);
  };

  const maxValue = Math.max(...data.map(item => item.value));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Monthly Performance</Text>
      
      <View style={styles.chartContainer}>
        <View style={styles.yAxis}>
          <Text style={styles.yAxisLabel}>100</Text>
          <Text style={styles.yAxisLabel}>75</Text>
          <Text style={styles.yAxisLabel}>50</Text>
          <Text style={styles.yAxisLabel}>25</Text>
          <Text style={styles.yAxisLabel}>0</Text>
        </View>
        
        <View style={styles.chartArea}>
          <View style={styles.gridContainer}>
            {[0, 25, 50, 75, 100].map((value, index) => (
              <View key={index} style={styles.gridLine} />
            ))}
          </View>
          
          <View style={styles.barsContainer}>
            {data.map((item, index) => (
              <View key={index} style={styles.barWrapper}>
                <View style={styles.barContainer}>
                  <View
                    style={[
                      styles.bar,
                      {
                        height: `${(item.value / 100) * 100}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.xAxisLabel}>{item.month}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
      
      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>📈 Average: {Math.round(data.reduce((sum, item) => sum + item.value, 0) / data.length)}</Text>
        <Text style={styles.statsText}>🔝 Peak: {maxValue}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    margin: 20,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 20,
  },
  chartContainer: {
    flexDirection: 'row',
    height: 200,
    marginBottom: 15,
  },
  yAxis: {
    width: 40,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: 10,
  },
  yAxisLabel: {
    fontSize: 10,
    color: '#808080',
  },
  chartArea: {
    flex: 1,
    position: 'relative',
  },
  gridContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
  },
  gridLine: {
    height: 1,
    backgroundColor: '#F5F5F5',
    width: '100%',
  },
  barsContainer: {
    flexDirection: 'row',
    height: '100%',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
  },
  barWrapper: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
  },
  barContainer: {
    flex: 1,
    width: 15,
    justifyContent: 'flex-end',
    marginHorizontal: 1,
  },
  bar: {
    backgroundColor: '#000000',
    width: '100%',
    borderRadius: 2,
    minHeight: 2,
  },
  xAxisLabel: {
    fontSize: 9,
    color: '#808080',
    marginTop: 5,
    transform: [{rotate: '-45deg'}],
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  statsText: {
    fontSize: 12,
    color: '#000000',
    fontWeight: '600',
  },
});

export default RandomGraph;