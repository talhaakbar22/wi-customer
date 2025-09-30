import React, { useEffect, useState } from 'react'
import { View, Text, Alert } from 'react-native'
import { RFValue } from 'react-native-responsive-fontsize'
import fonts from '../../constants/fonts'
import { useFocusEffect } from '@react-navigation/native';
import { fancyTimeFormat } from '../../utils/helperFunctions';
const TimerView = ({ duration, start = false, timeout_Function }) => {

    const [countDownTime, setcountDownTime] = useState(duration)
    useEffect(() => {
        const intervalId = setInterval(() => {
            if (start) {
                if (countDownTime > 0) {
                    setcountDownTime(countDownTime => countDownTime - 1)

                } else {
                    setcountDownTime(0)
                    timeout_Function()
                }
            } else {
                setcountDownTime(countDownTime)
            }
        }, 1000)
        return () => clearInterval(intervalId)
    });
    useFocusEffect(
        React.useCallback(() => {
            setcountDownTime(duration)
        }, [duration])
    );


    return (
        <View>
            <Text
                style={{
                    color: '#4A90E2',
                    fontSize: RFValue(16),
                    fontFamily: fonts.medium,
                    alignSelf: 'center',
                    marginVertical: 10,
                }}>
                {fancyTimeFormat(countDownTime)} remaining ...
            </Text>
        </View>
    )
}

export default TimerView