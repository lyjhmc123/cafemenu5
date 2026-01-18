import { StringTuneProvider } from './components/string-tune';
import CafeMenu from './pages/CafeMenu';

function App() {
  return (
    <StringTuneProvider modules={['lazy', 'split']}>
      <CafeMenu />
    </StringTuneProvider>
  );
}

export default App;
