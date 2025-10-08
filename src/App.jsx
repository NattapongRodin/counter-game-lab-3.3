import React from 'react';
import CounterGame from './components/CounterGame';

function App() {
    return (
        <div style={{ 
            minHeight: '100vh', 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '20px'
        }}>
            <CounterGame />
        </div>
    );
}

export default App;
