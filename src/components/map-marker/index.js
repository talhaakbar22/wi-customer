//import liraries
import React, { Component } from 'react';
import { View, Text, Image, } from 'react-native';
import { AppImages } from '../../assets/Images';
import styles from './styles';
const MarkerComponent = ({ location, type }) => {
    const getImagePath = () => {
        if (type == 'vehicle-pickup')
            return AppImages.carPickupMapIcon
        else if (type == 'vehicle-dropoff')
            return AppImages.vehicleDropoff
        else if (type == 'key-pickup')
            return AppImages.keyPickupMapIcon
        else if (type == 'user-location')
            return AppImages.homeIcon
    }
    const getTitle = () => {
        if (type == 'vehicle-pickup')
            return 'Vehicle pick up:'
        else if (type == 'vehicle-dropoff')
            return 'Vehicle drop off:'
        else if (type == 'key-pickup')
            return 'Key pick up:'
        else if (type == 'user-location')
            return 'You are here'
    }
    return (
        <View style={styles.container} >
            <View style={styles.markerView}>
                {
                    type != 'user-location' && (
                        <Image
                            source={getImagePath()}
                            style={type != 'vehicle-dropoff' && type != 'user-location' ? styles.imgView : styles.dropoffImageView}
                            resizeMode={"contain"}
                        />
                    )
                }
                <View style={type != 'vehicle-dropoff' && type != 'user-location' ? styles.homeView : styles.homeViewDropoff}>
                    <Text style={styles.HomeText}>{getTitle(getTitle)}</Text>
                    {
                        location && (
                            <Text style={styles.dropAddress}
                                numberOfLines={1}>
                                {location}
                            </Text>
                        )
                    }
                </View>
            </View>
        </View>
    );
};

// define your styles


//make this component available to the app
export default MarkerComponent;
