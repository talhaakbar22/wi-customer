import React from 'react';
import { InputToolbar } from "react-native-gifted-chat";

const InputToolBar = (props) => {
    return (
        <InputToolbar {...props}
            containerStyle={{
                paddingHorizontal: 5,
                borderTopColor: 'black',
                justifyContent: 'center',
                alignItems: 'center'
            }}

            placeholderTextColor="grey"
            textInputStyle={{ color: "black" }}
        />
    );
}
export default InputToolBar