// Original output returned by Google AI
import { useState, useEffect, useRef } from 'react';

export default function StationsDropdown({ arrowSrc }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="dropdown">
      <button
        type="button"
        className="dropdown-button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        Stations{' '}
        <img src={arrowSrc} width="25" height="25" alt="dropdown menu arrow" />
      </button>

      {isOpen && (
        <div className="dropdown-content">
          <a href="#station-1" onClick={() => setIsOpen(false)}>
            1. Kualakaʻi
          </a>
          <a href="#station-2" onClick={() => setIsOpen(false)}>
            2. Keoneʻae
          </a>
          <a href="#station-3" onClick={() => setIsOpen(false)}>
            3. Honouliuli
          </a>
          <a href="#station-4" onClick={() => setIsOpen(false)}>
            4. Hō‘ae‘ae
          </a>
          <a href="#station-5" onClick={() => setIsOpen(false)}>
            5. Pouhala
          </a>
          <a href="#station-6" onClick={() => setIsOpen(false)}>
            6. Hālaulani
          </a>
          <a href="#station-7" onClick={() => setIsOpen(false)}>
            7. Waiawa
          </a>
          <a href="#station-8" onClick={() => setIsOpen(false)}>
            8. Kalauao
          </a>
          <a href="#station-9" onClick={() => setIsOpen(false)}>
            9. Hālawa
          </a>
          <a href="#station-10" onClick={() => setIsOpen(false)}>
            10. Makalapa
          </a>
          <a href="#station-11" onClick={() => setIsOpen(false)}>
            11. Lelepaua
          </a>
          <a href="#station-12" onClick={() => setIsOpen(false)}>
            12. Āhua
          </a>
          <a href="#station-13" onClick={() => setIsOpen(false)}>
            13. Kahauiki
          </a>
        </div>
      )}
    </div>
  );
}
