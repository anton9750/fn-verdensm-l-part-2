const lightColors = {
  // A fresh teal palette that complements the colourful UN goal icons.
  accent: "#147D70",
  white: "#ffffff",
  background: "#F7FAF8",
  text: "#18332D",
  bannerBackground: "#E8F1ED",
  buttonBackground: "#DCEFE9",
  footerBackground: "#123F38",
  border: "#D5E2DC",
  placeholder: "#71847C",
  required: "#C93645",
};

const darkColors: typeof lightColors = {
  accent: "#55C7AA",
  white: "#ffffff",
  background: "#101C19",
  text: "#EAF4EF",
  bannerBackground: "#1B302A",
  buttonBackground: "#25483E",
  footerBackground: "#0B2924",
  border: "#36534A",
  placeholder: "#A1B5AC",
  required: "#FF7580",
};

export const theme = {
  colors: lightColors,

  fonts: {
    heading: "'Oswald', sans-serif",
    body: "'Open Sans', sans-serif",
  },

  fontSizes: {
    xs: "0.875rem",
    s: "1rem",
    m: "1.25rem",
    l: "1.5rem",
    xl: "1.875rem",
  },

  spacing: {
    xs: "0.75rem",
    s: "1rem",
    m: "1.5rem",
    l: "2rem",
    xl: "3.5rem",
  },

  sizes: {
    topBarHeight: "30px",
    bannerHeight: "100px",
    bannerHeightSmall: "72px",
    bannerIconWidth: "64px",
    bannerIconWidthSmall: "48px",
    headerLogoHeight: "108px",
    headerLogoHeightSmall: "72px",
    footerLogoHeight: "3.75rem",
    footerLogoHeightLarge: "8.75rem",
    inputWidth: "400px",
    inputHeight: "32px",
    textareaHeight: "143px",
    labelWidth: "125px",
    likeButtonSize: "64px",
    subjectCardHeight: "219px",
    subjectCardHeightSmall: "160px",
  },

  maxWidths: {
    content: "1262px",
  },

  radii: {
    s: "6px",
    round: "50%",
  },

  shadows: {
    input: "inset 1px 1px 3px rgba(15, 55, 45, 0.12)",
    button: "0 5px 14px rgba(15, 55, 45, 0.14)",
  },

  breakpoints: {
    mobile: "480px",
    tablet: "768px",
    desktop: "1024px",
  },
};

export const lightTheme = theme;

export const darkTheme: typeof theme = {
  ...theme,
  colors: darkColors,
};
