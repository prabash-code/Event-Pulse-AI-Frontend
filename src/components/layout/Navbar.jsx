
const Navbar = () => {


  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-white text-lg font-bold"><a href="/">EventPulseAI</a></div>
        <div className="space-x-4">
          <a href="/" className="text-gray-300 hover:text-white">Home</a>
          <a href="/Concerts" className="text-gray-300 hover:text-white">Concerts</a>
          <a href="/Sports" className="text-gray-300 hover:text-white">Sports</a>
          <a href="/Arts" className="text-gray-300 hover:text-white">Arts & Culture</a>
          <a href="/Festivals" className="text-gray-300 hover:text-white">Festivals</a>
        </div>
        <div className="space-x-4">
          <a href="/Login" className="text-gray-300 hover:text-white">Login</a>
          <a href="/Register" className="text-gray-300 hover:text-white">Register</a>
        </div>
      </div>

    </nav>
  );
}
export default Navbar;
