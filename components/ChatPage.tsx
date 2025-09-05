// // import HeaderDropdown from '@/components/HeaderDropdown';
// import api from '@/api/axios';
// import ChatMessage from '@/components/ChatMessage';
// import MessageIdeas from '@/components/MessageIdeas';
// import MessageInput from '@/components/MessageInput';
// import { defaultStyles } from '@/constants/Styles';
// import { useAuthContext } from '@/context/AuthContext';
// import { Message, Role } from '@/utils/interfaces';
// import { useHeaderHeight } from '@react-navigation/elements';
// import { FlashList } from '@shopify/flash-list';
// import { Stack, useLocalSearchParams, useNavigation } from 'expo-router';
// import React, { useEffect, useState } from 'react';
// import { Image, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
// import { fetch } from 'react-native-fetch-api';
// import FullScreenLoader from './FullScreenLoader';

// const ChatPage = () => {
//     const authContext = useAuthContext()
//     const [chatId, setChatId] = useState(null)
//     // const [version, setVersion] = useState("3.5")
//     const [messages, setMessage] = useState<Message[]>([])
//     const [messagesLoading, setMessagesLoading] = useState(false)
//     const [pageTitle, setPageTitle] = useState("New Chat")
//     const [height, setHeight] = useState(0);
//     const headerHeight = useHeaderHeight()

//     const { id } = useLocalSearchParams<{ id: string }>()
//     console.log(id)
//     const navigation = useNavigation();
//     useEffect(() => {
//         if (id) {
//             console.log("load for Chat ID:", id);
//             const fetchMessages = async () => {
//                 try {
//                     setMessagesLoading(true)
//                     const response = await api.get(`/assistant/chat/${id}`);
//                     console.log("Fetched messages:", response.data);
//                     setMessage(response.data.messages);
//                     navigation.setOptions({ headerTitle: response.data.title || "Unnamed Chat" })
//                     setPageTitle(response.data.title || "Unnamed Chat");
//                 } catch (error) {
//                     console.error("Error fetching messages:", error);
//                 } finally {
//                     setMessagesLoading(false);
//                 }
//             };
//             fetchMessages();
//         }
//     }, [id])

//     const getCompletions = async (message: string) => {
//         let chatIdTemp;
//         if (!chatId) {
//             const response = await api.post("/assistant/chat/start", { message });
//             console.log(response.data)
//             chatIdTemp = response.data.conversation_id;
//             setChatId(chatIdTemp);
//         }
//         // Add user message
//         const userMsg: Message = { content: message, role: Role.User };
//         const botMsg: Message = { content: "", role: Role.Bot };

//         setMessage((prev) => [...prev, userMsg, botMsg]);

//         try {
//             console.log("sending message")
//             console.log(process.env.EXPO_PUBLIC_API_URL)
//             console.log(chatId)
//             const response: any = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/assistant/chat/send/${chatId || chatIdTemp}`, {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                     "Authorization": `Bearer ${authContext?.authToken}`
//                 },
//                 reactNative: { textStreaming: true },
//                 body: JSON.stringify({ message }),
//             });

//             const reader = response._body?._bodyReadableStream.getReader();
//             if (!reader) {
//                 console.log("not reader")
//                 return
//             };
//             const decoder = new TextDecoder("utf-8");

//             let botReply = "";

//             while (true) {
//                 const { done, value } = await reader.read();
//                 if (done) break;

//                 const chunk = decoder.decode(value, { stream: true });
//                 botReply += chunk;
//                 // console.log("Received chunk:", chunk);
//                 // 🔹 Update last bot message in state
//                 setMessage((prev) => {
//                     const updated = [...prev];
//                     updated[updated.length - 1] = { ...updated[updated.length - 1], content: botReply };
//                     return updated;
//                 });
//             }
//         } catch (err) {
//             console.error("Streaming error:", err);
//         }
//     };



//     const onLayout = (event: any) => {
//         const { height } = event.nativeEvent.layout;
//         setHeight(height / 2);
//     };

//     return (
//         <KeyboardAvoidingView keyboardVerticalOffset={headerHeight} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={[defaultStyles.pageContainer]}>
//             <View style={[defaultStyles.pageContainer,]}>
//                 < Stack.Screen
//                     options={{
//                         headerTitle: () => (
//                             <Text style={{ fontWeight: 'bold', fontSize: 17 }}>{pageTitle}</Text>
//                             // <HeaderDropdown
//                             //     title="ChatGPT"
//                             //     items={[
//                             //         { key: "3.5", title: "GPT-3.5", icon: "icon1" },
//                             //         { key: "4", title: "GPT-4", icon: "icon2" },
//                             //     ]}
//                             //     onSelect={(key) => setVersion(key)}
//                             //     selected={version}
//                             // />
//                         ),

//                     }
//                     } />



//                 {messagesLoading ? (<FullScreenLoader />) :
//                     <View style={styles.page} onLayout={onLayout}>
//                         {messages.length == 0 && (
//                             <View style={[styles.logoContainer, { marginTop: height / 2 - 100 }]}>
//                                 <Image source={require('@/assets/images/logo-white.png')} style={styles.image} />
//                             </View>
//                         )}
//                         <FlashList
//                             data={messages}
//                             renderItem={({ item }) => <ChatMessage {...item} />}
//                             estimatedItemSize={400}
//                             contentContainerStyle={{ paddingTop: 30, paddingBottom: 100, paddingRight: 35 }}
//                             keyboardDismissMode="on-drag"
//                         />
//                     </View>
//                 }



//                 {messages.length === 0 &&
//                     <MessageIdeas onSelectCard={(message) => getCompletions(message)} />
//                 }
//                 <MessageInput onShouldMessageSend={(message) => getCompletions(message)} />
//             </View >
//         </KeyboardAvoidingView>
//     )
// }
// const styles = StyleSheet.create({
//     logoContainer: {
//         alignSelf: 'center',
//         alignItems: 'center',
//         justifyContent: 'center',
//         width: 50,
//         height: 50,
//         backgroundColor: '#000',
//         borderRadius: 50,
//     },
//     image: {
//         width: 30,
//         height: 30,
//         resizeMode: 'cover',
//     },
//     page: {
//         flex: 1,
//     },
// });
// export default ChatPage

















// import api from '@/api/axios';
// import ChatMessage from '@/components/ChatMessage';
// import MessageIdeas from '@/components/MessageIdeas';
// import MessageInput from '@/components/MessageInput';
// import { defaultStyles } from '@/constants/Styles';
// import { useAuthContext } from '@/context/AuthContext';
// import { Message, Role } from '@/utils/interfaces';
// import { useHeaderHeight } from '@react-navigation/elements';
// import { FlashList } from '@shopify/flash-list';
// import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
// import React, { useEffect, useRef, useState } from 'react';
// import { Image, KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
// import { fetch } from 'react-native-fetch-api';
// import FullScreenLoader from './FullScreenLoader';

// const ChatPage = () => {
//     const authContext = useAuthContext();
//     const router = useRouter();
//     const listRef = useRef<FlashList<Message>>(null);
//     const { id } = useLocalSearchParams<{ id?: string }>();

//     const [chatId, setChatId] = useState<string | null>(null);
//     const [messages, setMessages] = useState<Message[]>([]);
//     const [loading, setLoading] = useState<boolean>(false);
//     const [pageTitle, setPageTitle] = useState<string>("New Chat");

//     const headerHeight = useHeaderHeight();

//     useEffect(() => {
//         if (messages.length > 0) {
//             listRef.current?.scrollToEnd({ animated: false });
//         }
//     }, [messages[messages.length - 1]?.content]);



//     useEffect(() => {

//         if (!id) {
//             // new chat
//             setChatId(null);
//             setMessages([]);
//             setPageTitle("New Chat");
//             return;
//         }
//         console.log("id")
//         console.log(id)
//         if (id) {
//             console.log("inside fetch message when is new is false")
//             const fetchMessages = async () => {
//                 setLoading(true);
//                 try {
//                     const response = await api.get(`/assistant/chat/${id}`);
//                     setMessages(response.data.messages);
//                     setChatId(id); // set chatId from route
//                     setPageTitle(response.data.title || "Unnamed Chat");
//                 } catch (error) {
//                     console.error("Error fetching messages:", error);
//                 } finally {
//                     setLoading(false);
//                 }
//             };

//             fetchMessages();
//         }
//     }, [id]);

//     // 🔹 Stream response for completions
//     const getCompletions =
//         async (message: string) => {
//             const userMsg: Message = { content: message, role: Role.User };
//             const botMsg: Message = { content: "", role: Role.Bot };
//             setMessages((prev) => [...prev, userMsg, botMsg]);
//             let activeChatId = chatId;

//             // If it's a new chat, create one first
//             if (!activeChatId) {
//                 try {
//                     const response = await api.post("/assistant/chat/start", { message });
//                     activeChatId = response.data.conversation_id.toString();
//                     console.log(response.data)
//                     await authContext?.refreshChats();
//                     setChatId(activeChatId);
//                     setPageTitle(response.data.conversation_title || "Unnamed Chat");
//                 } catch (err) {
//                     console.error("Error starting chat:", err);
//                     return;
//                 }
//             }



//             console.log("set messages")
//             try {
//                 console.log("inside streaming try block")
//                 const response: any = await fetch(
//                     `${process.env.EXPO_PUBLIC_API_URL}/assistant/chat/send/${activeChatId}`,
//                     {
//                         method: "POST",
//                         headers: {
//                             "Content-Type": "application/json",
//                             "Authorization": `Bearer ${authContext?.authToken}`,
//                         },
//                         reactNative: { textStreaming: true },
//                         body: JSON.stringify({ message }),
//                     }
//                 );

//                 const reader = response._body?._bodyReadableStream.getReader();
//                 if (!reader) {
//                     console.log("No reader available");
//                     return
//                 };

//                 const decoder = new TextDecoder("utf-8");
//                 let botReply = "";

//                 while (true) {
//                     const { done, value } = await reader.read();
//                     if (done) break;

//                     const chunk = decoder.decode(value, { stream: true });
//                     botReply += chunk;

//                     // update last bot message incrementally
//                     setMessages((prev) => {
//                         const updated = [...prev];
//                         updated[updated.length - 1] = {
//                             ...updated[updated.length - 1],
//                             content: botReply,
//                         };
//                         return updated;
//                     });
//                 }

//             } catch (err) {
//                 console.error("Streaming error:", err);
//             }
//         }


//     return (
//         <KeyboardAvoidingView
//             keyboardVerticalOffset={headerHeight}
//             behavior={Platform.OS === "ios" ? "padding" : "height"}
//             style={defaultStyles.pageContainer}
//         >
//             <Stack.Screen
//                 options={{
//                     headerTitle: pageTitle,
//                 }}
//             />

//             {loading ? (
//                 <FullScreenLoader />
//             ) : (
//                 <View style={styles.page}>
//                     {messages.length === 0 && (
//                         <View style={styles.logoContainer}>
//                             <Image
//                                 source={require('@/assets/images/logo-white.png')}
//                                 style={styles.image}
//                             />
//                         </View>
//                     )}

//                     <FlashList
//                         data={messages}
//                         renderItem={({ item }) => <ChatMessage {...item} />}
//                         estimatedItemSize={400}
//                         contentContainerStyle={{ paddingTop: 30, paddingBottom: 100, paddingRight: 35 }}
//                         keyboardDismissMode="on-drag"
//                         onContentSizeChange={() => {
//                             if (messages.length > 0) {
//                                 listRef.current?.scrollToIndex({
//                                     index: messages.length - 1,
//                                     animated: true,
//                                 });
//                             }
//                         }}
//                     />
//                 </View>
//             )}

//             {messages.length === 0 && (
//                 <MessageIdeas onSelectCard={(message) => getCompletions(message)} />
//             )}

//             <MessageInput onShouldMessageSend={(message) => getCompletions(message)} />
//         </KeyboardAvoidingView>
//     );
// };

// const styles = StyleSheet.create({
//     logoContainer: {
//         flex: 1,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     image: {
//         width: 50,
//         height: 50,
//         resizeMode: "contain",
//     },
//     page: {
//         flex: 1,
//     },
// });

// export default ChatPage;


import api from '@/api/axios';
import ChatMessage from '@/components/ChatMessage';
import MessageIdeas from '@/components/MessageIdeas';
import MessageInput from '@/components/MessageInput';
import { defaultStyles } from '@/constants/Styles';
import { useAuthContext } from '@/context/AuthContext';
import { Message, Role } from '@/utils/interfaces';
import { useHeaderHeight } from '@react-navigation/elements';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View
} from 'react-native';
import { fetch } from 'react-native-fetch-api';
import FullScreenLoader from './FullScreenLoader';

const ChatPage = () => {
    const authContext = useAuthContext();
    const router = useRouter();
    const scrollViewRef = useRef<ScrollView>(null);
    const { id } = useLocalSearchParams<{ id?: string }>();

    const [chatId, setChatId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [pageTitle, setPageTitle] = useState<string>("New Chat");

    const headerHeight = useHeaderHeight();

    // Scroll to bottom function
    const scrollToBottom = () => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
    };

    // Scroll when new messages are added
    useEffect(() => {
        if (messages.length > 0) {
            setTimeout(() => {
                scrollToBottom();
            }, 100);
        }
    }, [messages.length]);

    useEffect(() => {
        if (!id) {
            setChatId(null);
            setMessages([]);
            setPageTitle("New Chat");
            return;
        }

        if (id) {
            const fetchMessages = async () => {
                setLoading(true);
                try {
                    const response = await api.get(`/assistant/chat/${id}`);
                    setMessages(response.data.messages);
                    setChatId(id);
                    setPageTitle(response.data.title || "Unnamed Chat");

                    // Scroll to bottom after loading messages
                    setTimeout(() => {
                        scrollToBottom();
                    }, 300);
                } catch (error) {
                    console.error("Error fetching messages:", error);
                } finally {
                    setLoading(false);
                }
            };

            fetchMessages();
        }
    }, [id]);

    const getCompletions = async (message: string) => {
        Keyboard.dismiss();

        const userMsg: Message = { content: message, role: Role.User };
        const botMsg: Message = { content: "", role: Role.Bot };
        setMessages((prev) => [...prev, userMsg, botMsg]);
        let activeChatId = chatId;

        if (!activeChatId) {
            try {
                const response = await api.post("/assistant/chat/start", { message });
                activeChatId = response.data.conversation_id.toString();
                await authContext?.refreshChats();
                setChatId(activeChatId);
                setPageTitle(response.data.conversation_title || "Unnamed Chat");
            } catch (err) {
                console.error("Error starting chat:", err);
                return;
            }
        }

        try {
            const response: any = await fetch(
                `${process.env.EXPO_PUBLIC_API_URL}/assistant/chat/send/${activeChatId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${authContext?.authToken}`,
                    },
                    reactNative: { textStreaming: true },
                    body: JSON.stringify({ message }),
                }
            );

            const reader = response._body?._bodyReadableStream.getReader();
            if (!reader) {
                console.log("No reader available");
                return;
            };

            const decoder = new TextDecoder("utf-8");
            let botReply = "";

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                botReply += chunk;

                setMessages((prev) => {
                    const updated = [...prev];
                    updated[updated.length - 1] = {
                        ...updated[updated.length - 1],
                        content: botReply,
                    };
                    return updated;
                });

                // Scroll after each update during streaming
                setTimeout(() => {
                    scrollToBottom();
                }, 50);
            }

            // Final scroll after streaming completes
            setTimeout(() => {
                scrollToBottom();
            }, 100);

        } catch (err) {
            console.error("Streaming error:", err);
        }
    }

    return (
        <KeyboardAvoidingView
            keyboardVerticalOffset={headerHeight}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={defaultStyles.pageContainer}
        >
            <Stack.Screen
                options={{
                    headerTitle: pageTitle,
                }}
            />

            {loading ? (
                <FullScreenLoader />
            ) : (
                <View style={styles.page}>
                    {messages.length === 0 && (
                        <View style={styles.logoContainer}>
                            <Image
                                source={require('@/assets/images/logo-white.png')}
                                style={styles.image}
                            />
                        </View>
                    )}

                    <ScrollView
                        ref={scrollViewRef}
                        style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}
                    >
                        {messages.map((message, index) => (
                            <ChatMessage key={index} {...message} />
                        ))}
                    </ScrollView>
                </View>
            )}

            {messages.length === 0 && (
                <MessageIdeas onSelectCard={(message) => getCompletions(message)} />
            )}

            <MessageInput onShouldMessageSend={(message) => getCompletions(message)} />
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    logoContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    image: {
        width: 50,
        height: 50,
        resizeMode: "contain",
    },
    page: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingTop: 30,
        paddingBottom: 100,
        paddingRight: 35,
    },
});

export default ChatPage;