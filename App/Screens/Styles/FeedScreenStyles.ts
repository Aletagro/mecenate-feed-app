import {StyleSheet} from 'react-native'
import {Colors, Spacing, Fonts, BorderRadius} from '../../Themes/tokens'

export default StyleSheet.create({
  container: {
    paddingVertical: Spacing.medium
  },
  errorContainer: {
    backgroundColor: Colors.background,
    marginHorizontal: Spacing.medium,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%'
  },
  errorImage: {
    width: 112,
    height: 112,
    marginBottom: Spacing.medium
  },
  errorText: {
    ...Fonts.title,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.medium
  },
  retryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.xSmall,
    borderRadius: BorderRadius.button,
    width: '100%',
    alignItems: 'center'
  },
  retryButtonText: {
    ...Fonts.button,
    color: Colors.textSecondary
  },
  loadingFooter: {
    padding: Spacing.large,
    alignItems: 'center'
  }
})
