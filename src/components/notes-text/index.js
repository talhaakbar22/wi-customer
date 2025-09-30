import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import fonts from '../../constants/fonts';
import { Divider } from 'react-native-paper';
import { Icon } from 'react-native-elements';
import { responsiveWidth } from 'react-native-responsive-dimensions';

const NotesTextCustom = ({ notes }) => {
    const [showAll, setShowAll] = useState(false)
    if (notes)
        return (
            <>
                <Divider bold={true} style={{ marginHorizontal: -10 }} />
                <View style={{ padding: 10 }}>
                    <Text style={styles.headerText}>
                        Additional Notes
                    </Text>
                    <Text style={styles.additionalText} numberOfLines={showAll ? undefined : 2}>
                        {notes}
                    </Text>
                </View>
                {notes?.length > 90 && <TouchableOpacity style={styles.showMoreContainer} onPress={() => setShowAll(!showAll)} >
                    <Text style={styles.showMore}>
                        {showAll ? 'Show less' : 'Show more'}
                    </Text>
                    <Icon type='feather' name={showAll ? 'chevron-up' : 'chevron-down'} size={RFValue(14)} color={'#717171'} />
                </TouchableOpacity>}
            </>
        )
    else return null
}

const styles = StyleSheet.create({
    headerText: {
        fontSize: RFValue(14),
        color: 'black',
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        marginVertical: 5,
    },
    additionalText: {
        color: '#717171',
        fontSize: RFValue(12),
        fontFamily: fonts.regular,
    },
    showMoreContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-end',
    },
    showMore: {
        color: '#717171',
        fontSize: RFValue(12),
        fontFamily: fonts.semibold,
        marginRight: responsiveWidth(1.5),
    },
})

export default NotesTextCustom;
