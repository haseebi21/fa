"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6">
      {/* Hero Section */}
      <section className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Welcome to Trading World
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Learn, Invest, and Grow with smart trading strategies. 
          We help traders achieve financial freedom with knowledge and tools.
        </p>
        <button className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">
          Start Trading
        </button>
      </section>

      {/* Services Section */}
      <section className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-5xl w-full">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Stock Trading</h3>
          <p className="mt-2 text-gray-600">
            Expert tips and analysis to help you make better stock market decisions.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Crypto Trading</h3>
          <p className="mt-2 text-gray-600">
            Stay ahead in the fast-moving world of cryptocurrency markets.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Forex Trading</h3>
          <p className="mt-2 text-gray-600">
            Learn global currency trading with strategies used by professionals.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} Trading World. All rights reserved.
      </footer>
    </main>
  );
};

export default HomePage;