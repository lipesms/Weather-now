import { createGlobalStyle } from 'styled-components';

export const colors = {
  neutral900: '#02012C',
  neutral800: '#262540',
  neutral0: '#fff'
}

export const breackponits = {
  desktop: '1024px',
  tablet: '768px'
}

export const GlobalCss = createGlobalStyle`
  *{
    margin:0;
    padding: 0;
    box-sizing: border-box;
    font-family: Roboto, sans-serif;
    list-style: none;
    color: ${colors.neutral0}
  }

  body{
    background-color: ${colors.neutral900}
  }

  .container{
    position: relative;
    max-width: 1024px;
    width: 100%;
    margin: 0 auto;

    @media(max-width:${breackponits.desktop}){
      max-width: 90%;
    }
  }
`
