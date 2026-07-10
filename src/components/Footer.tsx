/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-[#080808] border-t border-[#1a1a1a] py-12 text-gray-500 font-inter text-xs">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side Brand */}
        <div className="text-center md:text-left cursor-pointer" onClick={handleScrollToTop}>
          <p className="font-bebas text-lg text-white tracking-widest leading-none">SU RUZ FULLTRAINING</p>
          <p className="text-[9px] font-bold tracking-widest text-gray-500 uppercase mt-1">ENTRENAMIENTO ONLINE PERSONALIZADO</p>
        </div>

        {/* Middle Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 font-bold tracking-widest text-[10px]">
          <a href="#privacy" className="hover:text-white transition-colors uppercase">PRIVACY</a>
          <a href="#terms" className="hover:text-white transition-colors uppercase">TERMS</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors uppercase">INSTAGRAM</a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors uppercase">YOUTUBE</a>
        </div>

        {/* Right Side Copyright */}
        <div className="text-center md:text-right font-medium">
          <p className="uppercase">© {currentYear} ALL RIGHTS RESERVED.</p>
        </div>

      </div>
    </footer>
  );
}
