import React, { useState} from "react";
import styles from "./WordCard.module.css";

const WordCard = ({word, translation}) => {
    const [showTranslation, setShowTranslation] = useState(false);

    const [phonetic, setPhonetic] = useState("");
    const [audio, setAudio] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(false);

    const fetchWordData = async () => {
        if (phonetic || audio) return;

        setIsLoading(true);
        setError(false);

        try {
            const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);

            if (!response.ok) {
                throw new Error("Network response was not ok");
            }

            const data = await response.json();

            const foundPhonetic = data[0].phonetic || data[0].phonetics.find(p => p.text)?.text;
            setPhonetic(foundPhonetic || '');

            const foundAudio = data[0].phonetics.find(p => p.audio !== '')?.audio;
            if (foundAudio) {
                setAudio(new Audio(foundAudio));
            }
        } catch (err) {
            setError(true);
        } finally{
            setIsLoading(false);
        }
    };

    const handleCardClick = () => {
        setShowTranslation(!showTranslation);
        fetchWordData();
    };

    const playAudio = (e) => {
        e.stopPropagation();
        if (audio) {
            audio.play();
        }
    };

    return (
        <div className={styles.cardWrapper} onClick={handleCardClick} style={{ cursor: 'pointer' }}>
            <h2 className={styles.englishWord}>
                {word}
            </h2>

            <div className={styles.phonetic}>
                {isLoading && <span>Loading... ⏳</span>}
                {error && <span style={{ color: 'red' }}>Error 😔</span>}
                {!isLoading && !error && phonetic && <span>[{phonetic}]</span>}

                {!isLoading && audio && (
                    <button className={styles.audioBtn} onClick={playAudio}>
                        🔊
                    </button>
                )}
            </div>

            <div className={styles.translation}>
                {showTranslation ? translation : "Click to show translation"}
            </div>
        </div>
    )
};

export default WordCard;