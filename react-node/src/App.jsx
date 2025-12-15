import { useState } from 'react';

function App() {
const [isChanged, setIsChanged] = useState(false);
const handleClick = () => {
    setIsChanged(!isChanged);
}

return (
     <div className={`app ${isChanged ? "white" : "black"}`}>
    <h1>
        {isChanged ? "Màu đã trở lại" : "Màu đã thay đổi"}
    </h1>
    <button onClick={handleClick}>Đổi màu</button>
    </div>
);
}

export default App;
