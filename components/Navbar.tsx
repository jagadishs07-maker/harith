'use client';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { count } = useCart();

  return (
    <nav className="navbar">
      <a href="#" className="navbar-logo">++</a>
      <ul className="navbar-links">
        <li><a href="#products">Shop</a></li>
        <li>
          <a href="#" className="bag-btn">
            Bag ({count})
          </a>
        </li>
      </ul>
    </nav>
  );
}
