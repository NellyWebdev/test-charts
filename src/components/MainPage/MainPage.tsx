import { Button } from '@/components/ui/button.tsx';
import { useNavigate } from 'react-router-dom';

const MainPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center gap-4 mt-6">
      <Button
        variant="outline"
        className="w-40"
        style={{backgroundColor: 'black', color: 'white', borderColor: 'black'}}
        onClick={() => navigate('/chart')}
      >
        chart
      </Button>
      <Button
        variant="outline"
        className="w-40"
        style={{backgroundColor: 'black', color: 'white', borderColor: 'black'}}
        onClick={() => navigate('/reusable')}
      >
        reusable
      </Button>
    </div>
  );
};

export default MainPage;