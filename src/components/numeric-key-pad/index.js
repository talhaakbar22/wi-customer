import React from 'react';
import {
    Text,
    View,
    TouchableOpacity,
    Dimensions,
    FlatList,
    StyleSheet,
} from 'react-native';
import { AppColor } from '../../constants/Colors'
import { AppImages } from '../../assets/Images';
import Button from '../keyboard-number-button'
import Row from '../row-view'
import styles from './styles';
import Feather from 'react-native-vector-icons/Feather'
const NumericKeyPad = ({
    onPress,
}) => (
    <View style={styles.numbersContainer}>
        <Row>
            <Button text="7" onPress={() => onPress('7')} />
            <Button text="8" onPress={() => onPress('8')} />
            <Button text="9" onPress={() => onPress('9')} />
        </Row>
        <Row>
            <Button text="4" onPress={() => onPress('4')} />
            <Button text="5" onPress={() => onPress('5')} />
            <Button text="6" onPress={() => onPress('6')} />
        </Row>

        <Row>
            <Button text="1" onPress={() => onPress('1')} />
            <Button text="2" onPress={() => onPress('2')} />
            <Button text="3" onPress={() => onPress('3')} />
        </Row>

        <Row>
            <Button text="." onPress={() => onPress('.')} />
            <Button text="0" onPress={() => onPress('0')} />
            <TouchableOpacity style={styles.crossButton} onPress={() => onPress('back')} >
                <Feather name="delete" size={25} color={AppColor.defaultBackground} />
            </TouchableOpacity>
        </Row>
    </View>
    // <FlatList
    //     data={props.list}
    //     keyboardShouldPersistTaps={"always"}
    //     keyExtractor={item => item}
    //     numColumns={3}
    //     style={{
    //         alignSelf: 'center',
    //     }}
    //     contentContainerStyle={{
    //         justifyContent: 'space-between'
    //     }}
    //     renderItem={({ item }) => {
    //         return (<>
    //             {item === "back" ?
    //                 <TouchableOpacity
    //                     style={styles.numberButton}
    //                     onPress={() => {
    //                         props.onPress(item)
    //                     }}
    //                 >
    //                     <Image
    //                         source={AppImages.delete}
    //                         style={styles.deleteIcon}
    //                         resizeMode={'contain'}
    //                     ></Image>
    //                 </TouchableOpacity>
    //                 :
    //                 <TouchableOpacity
    //                     style={styles.numberButton}
    //                     onPress={() => {
    //                         props.onPress(item)
    //                     }}
    //                 >
    //                     <Text
    //                         style={styles.numberText}
    //                     >
    //                         {item}
    //                     </Text>
    //                 </TouchableOpacity>

    //             }
    //         </>
    //         )
    //     }}


    // />
);

export default NumericKeyPad