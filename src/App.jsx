import React, { useContext } from 'react';
import WordCard from './components/WordCard/WordCard';
import './App.css';
import { ThemeContext } from './ThemeContext';

function App() {
    const {theme, toggleTheme} = useContext(ThemeContext);

    return (
        <div className={`app-container ${theme}`}>
            <button className='theme-toggle-btn' onClick={toggleTheme}>
                {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
            </button>

            <h1 className="app-title">
                Flashcards
            </h1>

            <div className='cardsGrid'>
                <WordCard word="Developer" translation="Разработчик" />
                <WordCard word="Challenge" translation="Вызов / Испытание" />
                <WordCard word="Phone" translation="Телефон" />
                <WordCard word="Room" translation="Комната" />
                <WordCard word="Life" translation="Жизнь" />
                <WordCard word="Mouse" translation="Мышь" />
                <WordCard word="Timber" translation="Бревно" />
                <WordCard word="Carpet" translation="Ковер" />
                <WordCard word="Ran" translation="Бежал" />
                <WordCard word="Run" translation="Бегать" />
                <WordCard word="Truncate" translation="Сокращать" />
                <WordCard word="Legislature" translation="Парламент" />
                <WordCard word="Comprehend" translation="Понимать" />
                <WordCard word="Ensure" translation="Гарантировать" />
                <WordCard word="Entitle" translation="Позволять" />
                <WordCard word="Eagle" translation="Орел" />
                <WordCard word="Emphasize" translation="Выделить" />
                <WordCard word="Elaborate" translation="Расширять" />
            </div>
        </div>
    );
}

export default App;
