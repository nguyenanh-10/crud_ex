import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import ProductsPage from '../pages/ProductsPage';

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<ProductsPage />} />
                    <Route path="*" element={<ProductsPage />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
}