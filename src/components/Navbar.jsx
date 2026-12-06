import Logo from '../../assets/logo.png'

const Navbar = () => {
  return (
    <div>
      {/* Upper Navbar */}
      <div>
        <div>
            <div>
                <a href="#">
                    <img src={Logo} alt="Logo" />
                </a>
            </div>
            {/* Search Bar and Order button */}
            <div>
                <div className="group">
                    <input type="text" placeholder="Search for products, brands and more" className="w-50 sm:w-50 group-hover:w-75 transition-all duration-300 rounded-full border border-gray-300 px-2 py-1 focus:outline-none focus:border focus:border-primary" />
                </div>
            </div>
        </div>
      </div>  
    </div>
  )
}

export default Navbar