import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { faBars } from '@fortawesome/free-solid-svg-icons'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';


function Navbar() {

  const [menu, setIsMenu] = useState(false);

  function handleToggle() {
    setIsMenu(!menu);
  }

    return(
     <nav className="navbar">
      <Link to= "/" className="logo">MyShop</Link>
      
      {/*Search Container */}
      <div className='search-container'>
      <FontAwesomeIcon icon={faSearch} className='fa-search' />
      <input type='text' className='search-bar' placeholder='Search product name'/>
     </div>


     <div className='menu-container'>
      <button className='menu-button' onClick={handleToggle}>
        <FontAwesomeIcon icon={faBars} /> 
      </button>

      {/* Menu Toggle  */}
      {menu ? (
        <div className='mobile-menu'>
       <Link to= "/">Home</Link>
       <Link to= "/products">Products</Link>
       <Link to= "/cart">Cart</Link>
        </div>
      ) : null}
      </div>

      <div className="nav-links">
        <Link to="/" className="link">Home</Link>
        <Link to="/products" className="link">Products</Link>
        <Link to="/cart" className="link">
        <ShoppingCartIcon />
        </Link>
        <Link to="/login" className='link'>
        <AccountCircleIcon fontSize='medium'/>
        </Link>
      </div>
    </nav>
    )

}

export default Navbar