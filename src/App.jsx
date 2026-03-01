import React, { useContext, useState } from 'react';
import WordCard from './components/WordCard/WordCard';
import AddWordForm from './components/AddWordForm/AddWordForm';
import { useLocalStorage } from './hooks/useLocalStorage';
import StatsWidget from './components/Stats/StatsWidget';
import { ThemeContext } from './ThemeContext';

import './App.css';
import "./Layout.css";

function App() {
    const toggleLearned = (id) => {
        setWordsList(prevList => 
            prevList.map(word => 
                word.id === id ? {...word, isLearned: !word.isLearned} : word
            )
        );
    };

    const deleteWordEventLoopDemo = (id) => {
        console.log("1. [Синхронно] Пользователь нажал 'Удалить'. Начинаем процесс..");

        setTimeout(() => {
            console.log("4. [Макрозадача - setTimeout] Выполняется колбэк. Показываем всплывающее уведомление 'Слово удалено' (имитация).");
        }, 0);

        Promise.resolve().then(() => {
            console.log("3. [Макрозадача - Promise.resolve] Выполняется колбэк. Удаляем слово из списка.");
        });

        setWordsList(prevList => prevList.filter(word => word.id !== id));
        console.log("2. [Синхронно] Состояние React обновлено. Конец синхронного блока.");
    };

    const [isSideBarOpen, setIsSideBarOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const {theme, toggleTheme} = useContext(ThemeContext);

    const [wordsList, setWordsList] = useLocalStorage("english-words", [
        {id: 1, word: 'Hello', translation: 'привет'},
        {id: 2, word: 'World', translation: 'мир'},
        {id: 3, word: 'Key', translation: 'ключ'},
    ]);

    const learnedWords = wordsList.filter(word => word.isLearned);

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
            <button onClick={() => 
                setIsSideBarOpen(prev => !prev)
            } style={{position: "absolute", top: 20, left: 20}}>
                ☰ Menu
            </button>

            <div className={`side-container ${isSideBarOpen ? 'open' : ''}`}>
                <h2>Menu</h2>
                <button onClick={() => setIsModalOpen(true)}>
                    Learned words: {learnedWords.length}
                </button>
            </div>

            {isModalOpen && (
                <div className='modal-overlay' onClick={() => setIsModalOpen(false)}>
                    <div className='modal-content' onClick={(e) => e.stopPropagation()}>
                        <h2>
                            My vocabulary 🏆
                        </h2>
                        {learnedWords.length === 0 ? <p>Did not learn yeat</p> : (
                            <ul>
                                {learnedWords.map(w => <li key={w.id} className="text-success">{w.word} - {w.translation}</li>)}
                            </ul>
                        )}
                        <button onClick={() => setIsModalOpen(false)}>
                            Close
                        </button>
                    </div>
                </div>
            )}

            <button className='theme-toggle-btn' onClick={toggleTheme}>
                {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
            </button>

            <h1 className="app-title">
                Flashcards
            </h1>
            <AddWordForm onAddWord={handleAddWord} />
            <StatsWidget count={wordsList.length} theme={theme} />

            <div className='cards-grid'>
                {wordsList.map((item) => (
                    <div key={item.id} style={{position: "relative"}}>
                        <WordCard word={item.word} translation={item.translation}/>

                        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '10px' }}>
                            <button onClick={() => toggleLearned(item.id)}>
                                {item.isLearned ? '✅ Выучено' : '❌ Не выучено'}
                            </button>
                            
                            <button onClick={() => deleteWordEventLoopDemo(item.id)} style={{ background: 'red', color: 'white' }}>
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default App;
