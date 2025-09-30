import React from 'react';
import { View, } from 'react-native';
import { Icon } from 'react-native-elements';
import { Send } from "react-native-gifted-chat";

const SendButton = (props) => {
    return (
        <Send {...props} >
            <View>
                <Icon
                    type="material-community"
                    name="send-circle"
                    style={{ marginBottom: 5, marginRight: 5 }}
                    size={40}
                    color="#4A90E2"
                />
            </View>
        </Send>
    );
}
export default SendButton;
