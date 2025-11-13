
import './App.css'
// import PostFetcher from './components/PostFetcher'
import Counter from './components/Counter';
import useDocumentTitle from './components/hooks/useDocumentTitle';
import useWindowSize from './components/hooks/useWindowSize';

function App() {
  useDocumentTitle('React Custom Hooks')
  const WindowSize = useWindowSize();
  console.log(`APP: ${WindowSize.width}: ${WindowSize.height}`);

  return (
    <div>
      <h1>Vanilla JS + React</h1>

      {/* <PostFetcher /> */}

      <Counter />
      
      </div>
  )
}


export default App;
