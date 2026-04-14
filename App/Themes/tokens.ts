export const Colors = {
    background: '#FFFFFF',
    surface: '#F8F9FA',
    primary: '#6115CD',
    text: '#111416',
    textSecondary: '#FFFFFF',
    count: '#57626F',
    like: '#FF2B75'
}

export const Spacing = {
    xSmall: 8,
    small: 12,
    medium: 16,
    large: 24
}

export const BorderRadius = {
    icon: 10,
    card: 12,
    button: 14,
    stub: 22,
    full: 9999
}

const FontSize = {
    main: {
        fontSize: 15,
        lineHeight: 20
    },
    title: {
        fontSize: 18,
        lineHeight: 26
    },
    count: {
        fontSize: 13,
        lineHeight: 18
    },
    button: {
        fontSize: 15,
        lineHeight: 26
    },
}

const FontWeight = {
    base: 'normal',
    bold: '600',
    extraBold: '700'
}

export const Fonts = {
    mainBase: {
        ...FontSize.main,
        fontWeight: FontWeight.base
    },
    mainBold: {
        ...FontSize.main,
        fontWeight: FontWeight.bold
    },
    mainExtraBold: {
        ...FontSize.main,
        fontWeight: FontWeight.extraBold
    },
    title: {
        ...FontSize.title,
        fontWeight: FontWeight.extraBold
    },
    count: {
        ...FontSize.count,
        fontWeight: FontWeight.extraBold
    },
    button: {
        ...FontSize.button,
        fontWeight: FontWeight.bold
    },
}
