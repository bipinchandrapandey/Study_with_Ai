import React from "react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import AppRouter from "./routes/AppRouter";
import { Toaster } from "sonner";
import { BackgroundProvider } from "./components/common/BackgroundContext";

export default function App() {

    return (
        <BackgroundProvider>
            <div className="App flex flex-col min-h-screen font-sans antialiased text-gray-900 dark:text-gray-100 transition-colors duration-500">
      <Toaster position="top-center" richColors />
      <Header />

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AppRouter />
            </main>
            <Footer />
        </div>
        </BackgroundProvider>
    );
}









