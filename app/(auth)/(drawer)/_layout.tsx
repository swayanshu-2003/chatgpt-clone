
// import api from '@/api/axios'
// import Colors from '@/constants/Colors'
// import { Ionicons } from '@expo/vector-icons'
// import { DrawerContentScrollView, DrawerItem, DrawerItemList, DrawerToggleButton, useDrawerStatus } from '@react-navigation/drawer'
// import { Link, useRouter } from 'expo-router'
// import { Drawer } from 'expo-router/drawer'
// import React, { useEffect, useState } from 'react'
// import { Image, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native'
// import { useSafeAreaInsets } from 'react-native-safe-area-context'

// export const CustomDrawerContent = (props: any) => {
//     const [chats, setChats] = useState<{ id: number, title: string }[]>([])
//     const [loading, setLoading] = useState(false)
//     const { bottom, top } = useSafeAreaInsets()
//     const isDrawerOpen = useDrawerStatus() === 'open'
//     const router = useRouter()
//     useEffect(() => {
//         if (isDrawerOpen) {
//             loadChats()
//         }
//     }, [isDrawerOpen])
//     const loadChats = async () => {
//         console.log("loading chats")
//         try {
//             setLoading(true)
//             const response = await api.get('/assistant/chats/list')
//             console.log("chats loaded", response.data)
//             if (response.status = 200) {
//                 setChats(response.data)
//             }
//         } catch (error) {
//             console.error("Error loading chats", error)
//         } finally {
//             setLoading(false)
//         }
//     }
//     return (
//         <View style={{ flex: 1, marginTop: top }}>
//             {/* <View style={{ backgroundColor: "red" }}>
//                 <Text>Search</Text>
//             </View> */}
//             <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
//                 <DrawerItemList {...props} />
//                 {loading ? (
//                     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 10 }}>
//                         <Text>Loading...</Text>
//                     </View>
//                 ) :
//                     <View style={{ paddingHorizontal: 10, marginTop: 20 }}>
//                         <Text style={{ fontSize: 14, color: Colors.grey }}>Chats</Text>
//                         {chats?.map((chat) => (
//                             <DrawerItem
//                                 labelStyle={{ fontSize: 15 }}
//                                 key={chat.id}
//                                 label={chat.title || "Untitled Chat"}
//                                 inactiveTintColor='#000'
//                                 onPress={() => {
//                                     router.push({ pathname: "/(auth)/(drawer)/(chat)/[id]", params: { id: chat?.id?.toString() } })
//                                 }}

//                             />
//                         ))}
//                     </View>
//                 }
//             </DrawerContentScrollView>
//             <View style={{ padding: 16, paddingBottom: bottom }}>
//                 <Link href={'/(auth)/(modal)/settings'} asChild>
//                     <TouchableOpacity style={styles.footer}>
//                         <Image source={{ uri: "https://galaxies.dev/img/meerkat_2.jpg" }} style={styles?.avatar} />

//                         <Text
//                             style={styles.userName}
//                         >
//                             Swayanshu Panda
//                         </Text>
//                         <Ionicons name='ellipsis-horizontal' size={24} color={Colors.greyLight} />
//                     </TouchableOpacity>
//                 </Link>
//             </View>
//         </View>
//     )
// }

// const DrawerLayout = () => {
//     const dimensions = useWindowDimensions();
//     return (
//         // <GestureHandlerRootView style={{ flex: 1 }}>
//         <Drawer
//             drawerContent={CustomDrawerContent}
//             screenOptions={{
//                 headerLeft: () =>
//                 (<DrawerToggleButton
//                     tintColor="grey"
//                     pressColor="transparent"
//                     imageSource={require('@/assets/images/menu-icon.png')}
//                 />),
//                 headerStyle: {
//                     backgroundColor: Colors.light
//                 },
//                 headerShadowVisible: false,
//                 drawerActiveBackgroundColor: Colors.selected,
//                 drawerActiveTintColor: "#000",
//                 drawerInactiveTintColor: "#000",
//                 drawerItemStyle: { borderRadius: 12 },
//                 drawerLabelStyle: { marginLeft: 10 },
//                 overlayColor: 'rgba(0, 0, 0, 0.2)',
//                 drawerStyle: { width: dimensions.width * 0.7 }
//             }}
//         >
//             <Drawer.Screen
//                 name='(chat)/new'
//                 getId={() => Math.random().toString()}
//                 options={{
//                     headerShown: true,
//                     headerTitleAlign: 'center',
//                     title: "New Chat",
//                     drawerIcon: () => (
//                         <View style={[styles.item, { backgroundColor: '#000' }]}>
//                             <Image source={require('@/assets/images/logo-white.png')} style={styles.btnImage} />
//                         </View>
//                     ),
//                     headerRight: () => (
//                         <Link href={'/(auth)/(drawer)/(chat)/new'} push asChild>
//                             <TouchableOpacity>
//                                 <Ionicons name="create-outline" size={24} color={Colors.grey} style={{ marginRight: 16 }} />
//                             </TouchableOpacity>
//                         </Link>
//                     )
//                 }} />
//             <Drawer.Screen
//                 name='(chat)/[id]'

//                 options={{
//                     drawerItemStyle: {
//                         display: 'none'
//                     },
//                     headerShown: true,
//                     headerTitleAlign: 'center',
//                     title: "New Chat",
//                     drawerIcon: () => (
//                         <View style={[styles.item, { backgroundColor: '#000' }]}>
//                             <Image source={require('@/assets/images/logo-white.png')} style={styles.btnImage} />
//                         </View>
//                     ),
//                     headerRight: () => (
//                         <Link href={'/(auth)/(drawer)/(chat)/new'} push asChild>
//                             <TouchableOpacity>
//                                 <Ionicons name="create-outline" size={24} color={Colors.grey} style={{ marginRight: 16 }} />
//                             </TouchableOpacity>
//                         </Link>
//                     )
//                 }} />

//         </Drawer>
//         // </GestureHandlerRootView>
//     )
// }

// const styles = StyleSheet.create({
//     item: {
//         borderRadius: 15,
//         overflow: 'hidden',
//     },
//     btnImage: {
//         margin: 6,
//         width: 16,
//         height: 16,
//     },
//     footer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         gap: 12
//     },
//     avatar: {
//         width: 40,
//         height: 40,
//         borderRadius: 10,
//     },
//     userName: {
//         fontSize: 16,
//         fontWeight: 600,
//         flex: 1
//     }
// })

// export default DrawerLayout



// DrawerLayout.tsx
import api from '@/api/axios'
import Colors from '@/constants/Colors'
import { useAuthContext } from '@/context/AuthContext'
import { Ionicons } from '@expo/vector-icons'
import { DrawerContentScrollView, DrawerItem, DrawerItemList, DrawerToggleButton, useDrawerStatus } from '@react-navigation/drawer'
import { Link, useRouter } from 'expo-router'
import { Drawer } from 'expo-router/drawer'
import React, { useEffect, useState } from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const CustomDrawerContent = (props: any) => {
    const authContext: any = useAuthContext()
    const { chatList, setChatList } = authContext
    const [loading, setLoading] = useState(false)
    const { bottom, top } = useSafeAreaInsets()
    const isDrawerOpen = useDrawerStatus() === 'open'
    const router = useRouter()

    useEffect(() => {
        if (isDrawerOpen && chatList?.length === 0) {
            loadChats()
        }
    }, [isDrawerOpen])

    const loadChats = async () => {
        try {
            setLoading(true)
            const response = await api.get('/assistant/chats/list')
            if (response.status === 200) {
                setChatList(response.data)
            }
        } catch (error) {
            console.error("Error loading chats", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <View style={{ flex: 1, marginTop: top }}>
            <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
                <DrawerItemList {...props} />
                {loading ? (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 10 }}>
                        <Text>Loading...</Text>
                    </View>
                ) : (
                    <View style={{ paddingHorizontal: 10, marginTop: 20 }}>
                        <Text style={{ fontSize: 14, color: Colors.grey }}>Chats</Text>
                        {chatList?.map((chat: any) => (
                            <DrawerItem
                                labelStyle={{ fontSize: 15 }}
                                key={chat.id}
                                label={`${chat.title} ...` || "Untitled Chat"}
                                inactiveTintColor='#000'
                                onPress={() => {
                                    router.push({ pathname: "/(auth)/(drawer)/(chat)/[id]", params: { id: chat?.id?.toString() } })
                                }}
                            />
                        ))}
                    </View>
                )}
            </DrawerContentScrollView>

            <View style={{ padding: 16, paddingBottom: bottom }}>
                <Link href={'/(auth)/(modal)/settings'} asChild>
                    <TouchableOpacity style={styles.footer}>
                        <Image source={{ uri: "https://galaxies.dev/img/meerkat_2.jpg" }} style={styles.avatar} />
                        <Text style={styles.userName}>Swayanshu Panda</Text>
                        <Ionicons name='ellipsis-horizontal' size={24} color={Colors.greyLight} />
                    </TouchableOpacity>
                </Link>
            </View>
        </View>
    )
}

const DrawerLayout = () => {
    const dimensions = useWindowDimensions();
    return (
        <Drawer
            drawerContent={CustomDrawerContent}
            screenOptions={{
                headerLeft: () => (
                    <DrawerToggleButton
                        tintColor="grey"
                        pressColor="transparent"
                        imageSource={require('@/assets/images/menu-icon.png')}
                    />
                ),
                headerStyle: { backgroundColor: Colors.light },
                headerShadowVisible: false,
                drawerActiveBackgroundColor: Colors.selected,
                drawerActiveTintColor: "#000",
                drawerInactiveTintColor: "#000",
                drawerItemStyle: { borderRadius: 12 },
                drawerLabelStyle: { marginLeft: 10 },
                overlayColor: 'rgba(0, 0, 0, 0.2)',
                drawerStyle: { width: dimensions.width * 0.7 }
            }}
        >
            <Drawer.Screen
                name='(chat)/new'
                getId={() => Math.random().toString()}
                options={{
                    headerShown: true,
                    headerTitleAlign: 'center',
                    title: "New Chat",
                    drawerIcon: () => (
                        <View style={[styles.item, { backgroundColor: '#000' }]}>
                            <Image source={require('@/assets/images/logo-white.png')} style={styles.btnImage} />
                        </View>
                    ),
                    headerRight: () => (
                        <Link href={'/(auth)/(drawer)/(chat)/new'} push asChild>
                            <TouchableOpacity>
                                <Ionicons name="create-outline" size={24} color={Colors.grey} style={{ marginRight: 16 }} />
                            </TouchableOpacity>
                        </Link>
                    )
                }}
            />
            <Drawer.Screen
                name='(chat)/[id]'
                options={{
                    drawerItemStyle: { display: 'none' },
                    headerShown: true,
                    headerTitleAlign: 'center',
                    title: "Chat",
                    drawerIcon: () => (
                        <View style={[styles.item, { backgroundColor: '#000' }]}>
                            <Image source={require('@/assets/images/logo-white.png')} style={styles.btnImage} />
                        </View>
                    ),
                    headerRight: () => (
                        <Link href={'/(auth)/(drawer)/(chat)/new'} push asChild>
                            <TouchableOpacity>
                                <Ionicons name="create-outline" size={24} color={Colors.grey} style={{ marginRight: 16 }} />
                            </TouchableOpacity>
                        </Link>
                    )
                }}
            />
        </Drawer>
    )
}

const styles = StyleSheet.create({
    item: {
        borderRadius: 15,
        overflow: 'hidden',
    },
    btnImage: {
        margin: 6,
        width: 16,
        height: 16,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 10,
    },
    userName: {
        fontSize: 16,
        fontWeight: "600",
        flex: 1
    }
})

export default DrawerLayout
