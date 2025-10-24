"use client";

import { useEffect, useState } from "react";
import { productsAPI } from "@/lib/api";
import { useCartStore } from "@/store/cart";
import { ShoppingCart, Star, Sparkles, TrendingUp, Shield } from "lucide-react";
import toast from "react-hot-toast";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productsAPI.getAll();
      setProducts(response.data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    addItem(product, 1);
    toast.success(
      <div className="flex items-center">
        <ShoppingCart className="h-4 w-4 mr-2" />
        {product.name} added to cart!
      </div>,
      {
        style: {
          background: "#059669",
          color: "white",
        },
      }
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-100 border-t-emerald-600 mx-auto mb-4"></div>
          <p className="text-emerald-600 font-medium">
            Loading amazing products...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-emerald-100 rounded-full mb-6">
            <Sparkles className="h-5 w-5 text-emerald-600 mr-2" />
            <span className="text-sm font-semibold text-emerald-700">
              Welcome to the future of shopping
            </span>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl mb-6">
            Discover Amazing
            <span className="block text-emerald-600 mt-2">Products</span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600 leading-relaxed">
            Shop the latest trends with lightning-fast delivery, unbeatable
            prices, and exceptional quality. Your perfect shopping experience
            starts here.
          </p>

          {/* Feature badges */}
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <div className="flex items-center bg-white px-4 py-2 rounded-full border border-emerald-100">
              <TrendingUp className="h-5 w-5 text-emerald-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">
                Free Shipping
              </span>
            </div>
            <div className="flex items-center bg-white px-4 py-2 rounded-full  border border-yellow-100">
              <Star className="h-5 w-5 text-yellow-500 mr-2" />
              <span className="text-sm font-medium text-gray-700">
                Top Rated
              </span>
            </div>
            <div className="flex items-center bg-white px-4 py-2 rounded-full  border border-emerald-100">
              <Shield className="h-5 w-5 text-emerald-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">
                Secure Checkout
              </span>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="mb-8">
          <div className="flex items-center justify-center mb-12">
            <div className="flex items-center">
              <div className="h-1 w-16 bg-emerald-600 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-900 whitespace-nowrap">
                Featured Products
              </h2>
              <div className="h-1 w-16 bg-emerald-600 rounded-full ml-4"></div>
            </div>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-20">
              <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto border border-emerald-100">
                <div className="h-20 w-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShoppingCart className="h-10 w-10 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  No Products Yet
                </h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Our amazing products are coming soon! Check back for the
                  latest arrivals and exclusive deals.
                </p>
                <div className="h-2 bg-emerald-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full animate-pulse w-3/4 transition-all duration-1000"></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group"
                >
                  {/* Product Image */}
                  <div className="aspect-w-1 aspect-h-1 w-full h-56 bg-gray-100 relative overflow-hidden">
                    <img
                      src={
                        product.images?.[0] || "/images/placeholder-image.png"
                      }
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = "/images/placeholder-image.png";
                      }}
                    />
                    <div className="absolute top-4 right-4">
                      <div className="bg-white rounded-full p-2 shadow-lg">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors duration-200">
                      {product.name}
                    </h3>

                    <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Price and Rating */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-emerald-600">
                        ${product.price.toFixed(2)}
                      </span>
                      <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full border border-yellow-200">
                        <Star className="h-3 w-3 text-yellow-500 fill-current mr-1" />
                        <span className="text-xs font-semibold text-yellow-700">
                          4.5
                        </span>
                      </div>
                    </div>

                    {/* Stock Status */}
                    <div className="mb-6">
                      {product.stock > 0 ? (
                        <div className="flex items-center bg-green-50 px-3 py-1 rounded-full w-fit">
                          <div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
                          <span className="text-sm text-green-700 font-medium">
                            {product.stock} in stock
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center bg-red-50 px-3 py-1 rounded-full w-fit">
                          <div className="h-2 w-2 bg-red-500 rounded-full mr-2"></div>
                          <span className="text-sm text-red-700 font-medium">
                            Out of stock
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center ${
                        product.stock > 0
                          ? "bg-emerald-600 hover:bg-emerald-700 text-white transform hover:scale-105 shadow-md hover:shadow-lg"
                          : "bg-gray-200 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      {product.stock > 0 ? (
                        <>
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </>
                      ) : (
                        "Out of Stock"
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
