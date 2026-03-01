import React, { useContext, useState } from 'react';
import WordCard from './components/WordCard/WordCard';
import AddWordForm from './components/AddWordForm/AddWordForm';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';
import { ThemeContext } from './ThemeContext';

function App() {
    const {theme, toggleTheme} = useContext(ThemeContext);

    const [wordsList, setWordsList] = useLocalStorage("english-words", [
        {id: 1, word: 'Hello', translation: 'привет'},
        {id: 2, word: 'World', translation: 'мир'},
        {id: 3, word: 'Key', translation: 'ключ'},
    ]);

    const handleAddWord = ({ word, translation }) => {
        const newWordObject = {
            id: Date.now(),
            word,
            translation
        };

        setWordsList(prev => [newWordObject, ...prev]);
    };

    return (
        <div className={`app-container ${theme}`}>
            <button className='theme-toggle-btn' onClick={toggleTheme}>
                {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
            </button>

            <h1 className="app-title">
                Flashcards
            </h1>

            <AddWordForm onAddWord={handleAddWord} />

            <div className='cardsGrid'>
                {wordsList.map(item => {
                    return (
                        <WordCard key={item.id} word={item.word} translation={item.translation} />
                    )
                })}
            </div>
        </div>
    );
};

export default App;
