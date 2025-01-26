import React, {useState, useEffect} from 'react';
import {View, Text, ActivityIndicator, StyleSheet} from 'react-native';
import axios from 'axios';

const WeeklyHoroscope = ({route}) => {
  const {horoscope} = route.params;
  const [weeklyHoroscope, setWeeklyHoroscope] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWeeklyHoroscope(horoscope.name);
  }, [horoscope]);

  const fetchWeeklyHoroscope = async sign => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://api.horoscope.com/v1/weekly?sign=${sign}`,
      );
      setWeeklyHoroscope(response.data.weeklyHoroscope);
    } catch (error) {
      console.error('Error fetching weekly horoscope:', error);
      setWeeklyHoroscope('Burç yorumu alınamadı.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <Text style={styles.horoscopeText}>{weeklyHoroscope}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  horoscopeText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
});

export default WeeklyHoroscope;
