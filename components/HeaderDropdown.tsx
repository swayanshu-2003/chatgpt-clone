// import React from 'react'
// import { Text, View } from 'react-native'
// import * as DropdownMenu from 'zeego/dropdown-menu'

// export type HeaderDropDownProps = {
//     title: string
//     selected?: string
//     onSelect: (key: string) => void
//     items: Array<{ key: string, title: string, icon: string }>
// }

// const HeaderDropdown = ({ title, selected, onSelect, items }: HeaderDropDownProps) => {
//     return (
//         <DropdownMenu.Root>
//             <DropdownMenu.Trigger>
//                 <View>
//                     <Text style={{ fontWeight: 'bold', fontSize: 17 }}>{title} {selected}</Text>
//                 </View>
//             </DropdownMenu.Trigger>
//             <DropdownMenu.Content style={{ borderRadius: 30 }} >
//                 {items?.map(item => (
//                     <DropdownMenu.Item key={item.key} onSelect={() => onSelect(item.key)}>
//                         <DropdownMenu.ItemTitle>{item.title}</DropdownMenu.ItemTitle>
//                         {/* <DropdownMenu.ItemIcon>{item.icon}</DropdownMenu.ItemIcon> */}
//                     </DropdownMenu.Item>
//                 ))}
//             </DropdownMenu.Content>
//         </DropdownMenu.Root>
//     )
// }

// export default HeaderDropdown