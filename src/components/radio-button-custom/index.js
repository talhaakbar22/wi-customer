import React from 'react'
import { View, TouchableOpacity } from 'react-native'
import styles from './styles'
const RadioButton = ({ selected, onPress }) => {
    return (
        <TouchableOpacity onPress={() => onPress()} style={styles.container} >
            {
                selected && <View style={styles.selectedView} />
            }
        </TouchableOpacity>
    )
}

export default RadioButton