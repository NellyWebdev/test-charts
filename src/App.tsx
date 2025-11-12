import './App.css';
import ChartView from '@/components/chart/chartView.tsx';
import { Route, Routes } from 'react-router-dom';
import MainPage from '@/components/MainPage/MainPage.tsx';

function App() {

  return (
    <>
       <Routes>
         <Route path="/chart" element={ <ChartView />} />
         <Route path="/" element={ <MainPage />} />
      </Routes>
    </>
  );
}

export default App;
