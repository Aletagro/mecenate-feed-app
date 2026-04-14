import React, {useEffect, useCallback, useRef} from 'react'
import {View, Text, FlatList, RefreshControl, TouchableOpacity, ActivityIndicator, Image} from 'react-native'
import {observer} from 'mobx-react-lite'
import {SafeAreaView} from 'react-native-safe-area-context'
import PostCard from '../Components/PostCard'
import {feedStore} from '../Stores/Feed'
import {Colors} from '../Themes/tokens'
import Images from '../Images'
import Constants from '../Utils/Constants'

import Styles from './Styles/FeedScreenStyles'

export const FeedScreen = observer(() => {
    const isInitinal = useRef(true)

    useEffect(() => {
        if (isInitinal.current) {
            handleRetryLoad()
            isInitinal.current = false
        }
    }, [])

    const handleEndReached = useCallback(() => {
        if (feedStore.hasMore && !feedStore.isLoading) {
            feedStore.loadFeed()
        }
    }, [])

    const handleRetryLoad = useCallback(() => {
        feedStore.loadFeed(true)
    }, [])

    const keyExtractor = useCallback((item: any) => String(item.id), [])

    const renderItem = ({item}: {item: any}) => <PostCard post={item} />

    const renderFooter = () => {
        if (feedStore.isLoading) {
            return <View style={Styles.loadingFooter}>
                <ActivityIndicator color={Colors.primary} />
            </View>
        }
        return null
    }

    if (feedStore.error) {
        return <View style={Styles.errorContainer}>
            <Image source={Images.error} style={Styles.errorImage} />
            <Text style={Styles.errorText}>{feedStore.error}</Text>
            <TouchableOpacity style={Styles.retryButton} onPress={handleRetryLoad}>
                <Text style={Styles.retryButtonText}>Повторить</Text>
            </TouchableOpacity>
        </View>
    }

    return <SafeAreaView>
        <FlatList
            data={feedStore.posts}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            contentContainerStyle={Styles.container}
            onEndReached={handleEndReached}
            onEndReachedThreshold={1}
            refreshControl={
                <RefreshControl
                    refreshing={false}
                    onRefresh={handleRetryLoad}
                    tintColor={Colors.primary}
                />
            }
            ListFooterComponent={renderFooter}
            showsVerticalScrollIndicator={false}
            {...Constants.optimizationListParameters}
        />
    </SafeAreaView>
})

export default FeedScreen
