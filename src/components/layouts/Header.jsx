import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { GiShop } from 'react-icons/gi'
import { IoIosContact, IoMdBook } from 'react-icons/io'
import { IoHomeOutline } from 'react-icons/io5'
import { BsCart2 } from 'react-icons/bs'
import { FiMenu, FiX } from 'react-icons/fi'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { title: 'Home', path: '/', icon: <IoHomeOutline /> },
    { title: 'About', path: '/about', icon: <GiShop /> },
    { title: 'Product', path: '/product', icon: <IoMdBook /> },
    { title: 'Contact', path: '/contact', icon: <IoIosContact /> },
  ]

  return (
    <header className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-green-600">
          Shop<span className="text-black">verse</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <NavLink
              key={idx}
              to={link.path}
              className={({ isActive }) =>
                `${
                  isActive ? 'border-b-2 border-green-500 text-green-600' : 'text-gray-700'
                } flex items-center gap-1 font-semibold hover:text-green-600 transition`
              }
            >
              {link.title}
              <span className="text-lg">{link.icon}</span>
            </NavLink>
          ))}
        </nav>

        {/* Cart and Sign In */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/cart" className="relative text-gray-700 hover:text-green-600 transition">
            <BsCart2 className="text-2xl" />
            <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center text-xs animate-bounce">
              0
            </div>
          </Link>
          <button className="bg-green-500 hover:bg-green-700 text-white px-4 py-1 rounded transition">
            Sign In
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <nav className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col px-4 py-4 gap-4">
            {navLinks.map((link, idx) => (
              <li key={idx}>
                <NavLink
                  to={link.path}
                  onClick={() => setIsOpen(false)} // close menu on click
                  className={({ isActive }) =>
                    `${
                      isActive ? 'border-l-4 border-green-500 text-green-600' : 'text-gray-700'
                    } flex items-center gap-2 font-semibold px-2 py-1 hover:text-green-600 transition`
                  }
                >
                  <span className="text-xl">{link.icon}</span>
                  {link.title}
                </NavLink>
              </li>
            ))}
            <li>
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="relative flex items-center gap-2 text-gray-700 hover:text-green-600"
              >
                <BsCart2 className="text-2xl" />
                Cart
                <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center text-xs animate-bounce">
                  0
                </div>
              </Link>
            </li>
            <li>
              <button className="w-full bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded transition">
                Sign In
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Header
