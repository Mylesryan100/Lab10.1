import { useState, useEffect } from "react";


function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      

      setWindowSize(prev => ({
        ...prev,
        width: window.innerWidth,
        height: window.innerHeight,
      }));
    //   console.log(windowSize);
    //   console.log(windowSize);
      console.log(window.innerWidth);
      console.log(window.innerHeight);
    };
    window.addEventListener("resize", handleResize);
    // Clean up function
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [windowSize]);

  return windowSize;
}

export default useWindowSize;
