import React, {useMemo, useCallback, useState} from 'react'
import {View, Text, Image, TouchableOpacity} from 'react-native'
import type {Post} from '../Types/post'
import {Like, Comment, Money} from '../Icons' 
import {BlurView} from 'expo-blur'

import Styles from './Styles/PostCardStyles'

type Props = {
  post: Post
}

export const PostCard = ({post}: Props) => {
    const [isLiked, setIsLiked] = useState(post.isLiked)
    const [previewLines, setPreviewLines] = useState<number | undefined>(undefined)
    const [showMore, setShowMore] = useState(false)
    const isPaidLocked = useMemo(() => post.tier === 'paid', [])

    const handleLike = useCallback(() => {
        // тут будет обработка нажатия на лайк. Пока просто заглушка, чтобы можно было переключать стейт
        setIsLiked(!isLiked)
    }, [isLiked])

    const handlePressMore = useCallback(() => {
        setShowMore(true)
    }, [])

    const handleDonate = useCallback(() => {
        // тут будет обработка нажатия на кнопку "Отправить донат"
    }, [])

    const handelPreviewLaout = useCallback((event) => {
        const {lines} = event.nativeEvent
        if (lines.length > 2) {
            setPreviewLines(2)
        }
    }, [])

    const renderStub = useCallback(() => <>
        <View>
            <Image source={{uri: post.coverUrl}} style={Styles.image}/>
            <BlurView intensity={80} tint='dark' style={Styles.lockedOverlay}>
                <View style={Styles.iconBox}>
                <Money />
                </View>
                <Text style={Styles.lockedMessage}>
                Контент скрыт пользователем.{'\n'}
                Доступ откроется после доната
                </Text>
                <TouchableOpacity 
                style={Styles.donateButton} 
                onPress={handleDonate}
                activeOpacity={0.7}
                >
                <Text style={Styles.donateButtonText}>Отправить донат</Text>
                </TouchableOpacity>
            </BlurView>
        </View>
        <View style={Styles.stubTitle}/>
        <View style={Styles.stubText}/>
    </>, [])

    const renderCard = useCallback(() => <View>
        <Image source={{uri: post.coverUrl}} style={Styles.image}/>
        <View style={Styles.container}>
            <Text style={Styles.title}>{post.title}</Text>
            {showMore
                ? <Text style={Styles.text}>{post.body}</Text>
                : <> 
                    <Text style={Styles.text} numberOfLines={previewLines} onTextLayout={handelPreviewLaout}>{post.preview}</Text>
                    {previewLines === 2
                        ? <View style={Styles.moreContainer}>
                            <View style={Styles.fadeOut} />
                            <Text style={Styles.more} onPress={handlePressMore}>Показать еще</Text>
                        </View>
                        : null
                    }
                </>
            }
            <View style={Styles.countContainer}>
                <TouchableOpacity
                    style={[Styles.count, isLiked && Styles.likedCount]}
                    onPress={handleLike}
                >
                    <Like isLiked={isLiked} />
                    <Text style={[Styles.countText, isLiked && Styles.likedCountText]}>{post.likesCount}</Text>
                </TouchableOpacity>
                <View style={Styles.count}>
                    <Comment />
                    <Text style={Styles.countText}>{post.commentsCount}</Text>
                </View>
            </View>
        </View>
    </View>, [isLiked, showMore, previewLines])

    return <View style={Styles.card}>
        <View style={Styles.header}>
            <Image source={{uri: post.author?.avatarUrl}}  style={Styles.avatar}/>
            <Text style={Styles.authorName}>{post.author.displayName}</Text>
        </View>
        {isPaidLocked
            ? renderStub()
            : renderCard()
        }
    </View>
}

export default PostCard
