import {HeaderContainer, Units} from './styles'

import logo from '../../assets/images/logo.svg'
import units from '../../assets/images/icon-units.svg'
import dropdow from '../../assets/images/icon-dropdown.svg'

const Header = () => (
  <HeaderContainer>
    <img src={logo} alt='Weather Now'/>
    <Units>
      <img src={units}/>
      <p>Units</p>
      <img src={dropdow} />
    </Units>
  </ HeaderContainer>
)

export default Header
