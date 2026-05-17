import React, { useState, useEffect } from 'react';

const CountdownTimer = ({ endTime, onEnd }) => {
    const calculateTimeLeft = () => {
        const difference = +new Date(endTime) - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
                total: difference
            };
        } else {
            timeLeft = { total: 0 };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            const newTime = calculateTimeLeft();
            setTimeLeft(newTime);
            if (newTime.total <= 0 && onEnd) {
                onEnd();
            }
        }, 1000);

        return () => clearTimeout(timer);
    });

    if (timeLeft.total <= 0) return null;

    const formatTime = () => {
        if (timeLeft.days > 0) {
            return `${timeLeft.days}D ${timeLeft.hours} hr ${timeLeft.minutes} min ${timeLeft.seconds} sec`;
        }
        return `${String(timeLeft.hours).padStart(2, '0')}:${String(timeLeft.minutes).padStart(2, '0')}:${String(timeLeft.seconds).padStart(2, '0')}`;
    };

    return (
        <div className="flash-sale-timer" style={{
            background: '#d50055',
            color: '#fff',
            padding: '4px 10px',
            borderRadius: '4px',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px'
        }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>{formatTime()}</span>
        </div>
    );
};

export default CountdownTimer;
