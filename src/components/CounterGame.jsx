import React, { useEffect, useRef, useState } from 'react';
import './CounterGame.css';

function CounterGame() {
    // States พื้นฐาน - ให้มาแล้ว
    const [score, setScore] = useState(0);
    const [isGameActive, setIsGameActive] = useState(false);
    
    // TODO: นักศึกษาจะเพิ่ม states เพิ่มเติมใน Challenge
    const [level, setLevel] = useState(1);              // Challenge 1
    const [highScore, setHighScore] = useState(0);      // Challenge 1
    const [clickStreak, setClickStreak] = useState(0);  // Challenge 2
    const [timeLeft, setTimeLeft] = useState(30);       // Challenge 3 (วินาที)
    const totalTime = 30;                                // ระยะเวลาเริ่มต้น
    const timerRef = useRef(null);                      // เก็บ interval id

    // ฟังก์ชันเริ่มเกม - พื้นฐาน
    const startGame = () => {
        setScore(0);
        setIsGameActive(true);
        // TODO: นักศึกษาจะรีเซ็ต states อื่นๆ ใน Challenge
        setLevel(1);
        setClickStreak(0);
        setTimeLeft(totalTime);

        // เริ่ม Timer (Challenge 3)
        clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    // เวลาหมด: auto stop
                    clearInterval(timerRef.current);
                    setIsGameActive(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    // ฟังก์ชันเพิ่มคะแนน - พื้นฐาน
    const clickButton = () => {
        if (isGameActive) {
            // ใช้ฟังก์ชันอัปเดตตามค่าก่อนหน้า เพื่อความถูกต้องเมื่อมีหลาย setState
            setScore(prev => {
                const newScore = prev + 1;
                // TODO: นักศึกษาจะเพิ่ม logic การคำนวณเลเวลใน Challenge
                const newLevel = Math.floor(newScore / 10) + 1; // ทุก 10 คะแนน = อัปเลเวล
                setLevel(newLevel);
                return newScore;
            });

            // Challenge 2: จัดการ streak + โบนัสทุก 5 ครั้ง
            setClickStreak(prev => {
                const newStreak = prev + 1;
                if (newStreak % 5 === 0) {
                    // โบนัส!
                    setScore(prevScore => prevScore + 5);
                }
                return newStreak;
            });
        }
    };

    // ฟังก์ชันหยุดเกม - พื้นฐาน  
    const stopGame = () => {
        setIsGameActive(false);
        // TODO: นักศึกษาจะเพิ่มการบันทึกคะแนนสูงสุดใน Challenge
        setHighScore(prev => (score > prev ? score : prev));
        clearInterval(timerRef.current);
    };

    // ป้องกัน memory leaks เมื่อคอมโพเนนต์ถูกถอด
    useEffect(() => {
        return () => clearInterval(timerRef.current);
    }, []);

    // คิดเปอร์เซ็นต์เวลาเพื่อแสดง progress bar
    const timePercent = Math.max(0, Math.min(100, (timeLeft / totalTime) * 100));

    return (
        <div className="game-container">
            <h1 className="game-title">🎮 เกมนับคะแนน</h1>

            {/* Progress bar สำหรับเวลา (Challenge 3) */}
            <div className="timebar" aria-label="time progress">
                <div style={{ width: `${timePercent}%` }} />
            </div>
            <div style={{ fontSize: '.9rem', color: '#6c757d', marginBottom: '10px' }}>
                ⏱️ เวลาเหลือ: <strong>{timeLeft}</strong> วินาที
            </div>
            
            {/* สถิติเกม - พื้นฐาน */}
            <div className="stats-container">
                <div className="stat-box">
                    <div className="stat-number" style={{ color: '#007bff' }}>
                        {score}
                    </div>
                    <div className="stat-label">คะแนน</div>
                </div>
                
                {/* TODO: นักศึกษาจะเพิ่ม Level และ High Score ใน Challenge */}
                <div className="stat-box">
                    <div className="stat-number" style={{ color: '#28a745' }}>
                        {level}
                    </div>
                    <div className="stat-label">เลเวล</div>
                </div>
            </div>

            {/* กล่องสถิติเพิ่มเติม (High Score / Streak) */}
            <div className="stats-container">
                <div className="stat-box">
                    <div className="stat-number" style={{ color: '#fd7e14' }}>
                        {highScore}
                    </div>
                    <div className="stat-label">คะแนนสูงสุด</div>
                </div>
                <div className="stat-box">
                    <div className="stat-number" style={{ color: '#6610f2' }}>
                        {clickStreak}
                    </div>
                    <div className="stat-label">สตรีคการคลิก</div>
                </div>
            </div>

            {/* ปุ่มควบคุมเกม */}
            <div className="game-buttons">
                {!isGameActive ? (
                    // ปุ่มเริ่มเกม
                    <button 
                        className="game-btn btn-start"
                        onClick={startGame}
                    >
                        🚀 เริ่มเกม
                    </button>
                ) : (
                    // ปุ่มเล่นเกม
                    <div>
                        <button 
                            className={`game-btn btn-click ${!isGameActive ? 'btn-disabled' : ''}`}
                            onClick={clickButton}
                            disabled={!isGameActive}
                        >
                            👆 คลิก! (+1)
                        </button>
                        <br />
                        <button 
                            className="game-btn btn-stop"
                            onClick={stopGame}
                        >
                            ⏹️ หยุดเกม
                        </button>
                    </div>
                )}
            </div>

            {/* แสดงผลเมื่อเกมจบ */}
            {!isGameActive && score > 0 && (
                <div className="game-result">
                    <h3>🎉 เกมจบแล้ว!</h3>
                    <p>คะแนนรวม: <strong>{score}</strong> คะแนน</p>
                    {/* TODO: นักศึกษาจะเพิ่มการแสดงสถิติอื่นๆ ใน Challenge */}
                    <p>เลเวลที่ทำได้: <strong>{level}</strong></p>
                    <p>สตรีคสูงสุดในรอบนี้: <strong>{clickStreak}</strong></p>
                </div>
            )}

            {/* คำแนะนำการเล่น */}
            <div className="instructions">
                <h4>📖 วิธีเล่น:</h4>
                <ul style={{ textAlign: 'left', paddingLeft: '20px' }}>
                    <li>คลิก "เริ่มเกม" เพื่อเริ่มเล่น</li>
                    <li>คลิกปุ่ม "คลิก!" เพื่อเก็บคะแนน</li>
                    <li>ทุก 10 คะแนน เลเวลจะเพิ่มขึ้น 1 ระดับ</li>
                    <li>ทุกสตรีคครบ 5 ครั้ง จะได้รับโบนัส +5 คะแนน</li>
                    <li>มีเวลา 30 วินาที เกมจะหยุดอัตโนมัติเมื่อหมดเวลา</li>
                    {/* TODO: นักศึกษาจะเพิ่มกติกาใหม่ใน Challenge */}
                </ul>
            </div>

            {/* Debug Info สำหรับการเรียนรู้ */}
            <div style={{ 
                marginTop: '20px', 
                padding: '10px', 
                background: '#f8f9fa', 
                borderRadius: '5px',
                fontSize: '0.8rem',
                color: '#666'
            }}>
                <strong>Debug States:</strong><br />
                score: {score} | isGameActive: {isGameActive.toString()} | level: {level} | highScore: {highScore} | clickStreak: {clickStreak} | timeLeft: {timeLeft}
                {/* TODO: นักศึกษาจะเพิ่ม states อื่นๆ ที่นี่ */}
            </div>
        </div>
    );
}

export default CounterGame;
