import React, { Component } from 'react';
import { Text, TouchableHighlight, Image, View, Dimensions, TouchableOpacity, SafeAreaView } from 'react-native';
import CardView from 'react-native-cardview';
import { Icon } from 'react-native-elements';
import { AppImages } from '../../assets/Images';
import styles from './styles';
const { height, width } = Dimensions.get('screen')
import { useNavigation } from '@react-navigation/native'
import RouteNames from '../../constants/route-names'
const Header = ({
    hideHeader,
    showBack,
    func,
    avatar,
    name,
}) => {
    const navigation = useNavigation()
    return (
        <View style={{ flexDirection: hideHeader ? 'row' : 'column', }}>
            {/* {showBack ?
                <TouchableOpacity style={styles.backButtonContainer} onPress={func} >
                    <Image
                        source={AppImages.backCircle}
                        style={styles.backButtonImage}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
                :
                <View style={{ flex: 0.5 }} />
            } */}
            {
                showBack && (
                    <TouchableOpacity style={styles.hamburgerIconContainer} onPress={() => {
                        if (name == "signup") {
                            navigation.navigate(RouteNames.welcomeScreen)
                        } else {
                            navigation.goBack()
                        }

                    }} >
                        <Icon type="entypo" size={20} color="#000" name="chevron-thin-left" />
                    </TouchableOpacity>
                )
            }
            {hideHeader ? (
                <View style={styles.headerHiddenContainer}>
                    <CardView style={styles.cardViewContainer} cornerRadius={40 / 2} cardElevation={5} >
                        <Image source={avatar == "" ? AppImages.profileImag : { uri: avatar }} style={styles.userImage} />
                    </CardView>
                    <Text style={styles.nameText}>
                        {name}
                    </Text>
                </View>
            ) :
                (
                    <Image source={AppImages.blueLogo} style={styles.appLogo} resizeMode="contain" />
                )}

        </View>
    )
}
export default Header