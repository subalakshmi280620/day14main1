import Blog from "./pages/Blog";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <Blog />
    </ThemeProvider>
  );
}

export default App;