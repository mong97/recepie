import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CalculatorPage } from './pages/CalculatorPage';
import { OrderPage } from './pages/OrderPage';
import { CreateRecipePage } from './pages/CreateRecipePage';
import { RecipeDetailPage } from './pages/RecipeDetailPage';
import { OrderProvider } from './context/OrderContext';
import { RecipeProvider } from './context/RecipeContext';
import { HomePage } from './pages/HomePage';

function App() {
  return (
    <RecipeProvider>
      <OrderProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/calculator" element={<CalculatorPage />} />
              <Route path="/orders" element={<OrderPage />} />
              <Route path="/create-recipe" element={<CreateRecipePage />} />
              <Route path="/edit/:id" element={<CreateRecipePage />} />
              <Route path="/recipe/:id" element={<RecipeDetailPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </OrderProvider>
    </RecipeProvider>
  );
}

export default App;
