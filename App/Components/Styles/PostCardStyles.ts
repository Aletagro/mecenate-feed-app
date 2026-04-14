import {StyleSheet} from 'react-native'
import {Colors, Spacing, BorderRadius, Fonts} from '../../Themes/tokens'

export default StyleSheet.create({
  card: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.card,
    marginBottom: Spacing.medium,
    paddingVertical: Spacing.small
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.medium,
    marginBottom: Spacing.medium
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.small
  },
  authorName: {
    ...Fonts.mainExtraBold,
    color: Colors.text
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    marginBottom: Spacing.xSmall
  },
  container: {
    paddingHorizontal: Spacing.medium,
  },
  title: {
    ...Fonts.title,
    color: Colors.text,
    marginBottom: Spacing.xSmall
  },
  text: {
    ...Fonts.mainBase,
    color: Colors.text,
    marginBottom: Spacing.medium
  },
  moreContainer: {
    position: 'absolute',
    right: Spacing.medium,
    bottom: 52,
    flexDirection: 'row'
  },
  fadeOut: {
    width: 20,
    height: 20,
    experimental_backgroundImage: 'linear-gradient(90deg, rgba(256, 256, 256, 0) 0%, rgba(256, 256, 236, 1) 80%)'
  },
  more: {
    ...Fonts.mainBase,
    color: Colors.primary,
    backgroundColor: Colors.background
  },
  countContainer: {
    flexDirection: 'row',
    gap: 8
  },
  count: {
    backgroundColor: Colors.surface,
    padding: 6,
    paddingRight: Spacing.small,
    borderRadius: BorderRadius.full,
    flexDirection: 'row',
    alignItems: 'center'
  },
  likedCount: {
    backgroundColor: Colors.like
  },
  countText: {
    ...Fonts.count,
    color: Colors.count,
    marginLeft: Spacing.xSmall
  },
  likedCountText: {
    color: Colors.textSecondary
  },
  blur: {
    flex: 1,
    padding: 20,
    margin: 16,
    textAlign: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: 20
  },
  lockedOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconBox: {
    width: 42,
    height: 42,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.icon,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xSmall
  },
  lockedMessage: {
    ...Fonts.mainBold,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.small
  },
  donateButton: {
    backgroundColor: Colors.primary,
    width: 240,
    paddingVertical: Spacing.xSmall,
    borderRadius: BorderRadius.button,
    alignItems: 'center'
  },
  donateButtonText: {
    ...Fonts.button,
    color: Colors.textSecondary
  },
  stubTitle: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.stub,
    width: 164,
    height: 26,
    margin: Spacing.medium,
    marginBottom: Spacing.xSmall
  },
  stubText: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.stub,
    height: 40,
    flex: 1,
    marginHorizontal: Spacing.medium
  }
})