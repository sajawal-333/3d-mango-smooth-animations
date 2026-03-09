export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white/70 py-16 px-6 md:px-12 border-t border-white/5 relative z-10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-pink-500 mb-4 inline-block">
                        Nano Banana
                    </h2>
                    <p className="text-sm">
                        Cold pressed, nutrient dense, and absurdly fresh. Welcome to the future of juice.
                    </p>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4">Shop</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">Mango Cream</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Dutch Chocolate</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Ruby Pomegranate</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Variety Pack</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4">Support</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4">Stay Fresh</h3>
                    <p className="text-sm mb-4">Subscribe to our newsletter for exclusive offers and fresh releases.</p>
                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-l-md focus:outline-none focus:border-orange-500 text-sm w-full"
                        />
                        <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-r-md transition-colors text-sm font-semibold">
                            Join
                        </button>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs">
                <p>&copy; {new Date().getFullYear()} Nano Banana. All rights reserved.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
