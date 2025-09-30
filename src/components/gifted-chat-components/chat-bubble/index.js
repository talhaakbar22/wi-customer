import React, { Component } from 'react';
import { Bubble, } from "react-native-gifted-chat";

const ChatBubble = (props) => {
    const { currentMessage } = props
    return (
        <Bubble
            {...props}
            currentMessage={currentMessage?.type == 'RESCHEDULE' ? {
                text: `${currentMessage?.user?.name} has requested to reschedule the winch`,
                createdAt: currentMessage?.createdAt,
                image: null,
            } : currentMessage?.type == 'RESCHEDULE_REQUEST_ACCEPT' ? {
                text: `You have accepted the rescheduled time`,
                createdAt: currentMessage?.createdAt,
                image: null,
            } : {
                text: currentMessage?.text,
                createdAt: currentMessage?.createdAt,
                image: null,
            }}
            wrapperStyle={{
                right: {
                    backgroundColor: "#4A90E2",
                },
                left: {
                    backgroundColor: "#EAECF2",
                },
            }}
            textStyle={{
                right: {
                    color: "#fff",
                },
            }}
        />
    );
}
export default ChatBubble